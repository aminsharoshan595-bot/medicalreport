import os
from typing import List
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
import models, database
from auth import get_current_user
from services.ocr_service import extract_text_from_file
from services.ai_service import generate_report_explanation, chat_with_report

router = APIRouter(prefix="/reports", tags=["reports"])

class AnalysisResponse(BaseModel):
    analysis_id: int
    report_id: int
    summary: str
    explanation: str
    recommendations: str
    
    class Config:
        from_attributes = True

class ReportResponse(BaseModel):
    report_id: int
    filename: str
    upload_date: str
    extracted_text: str
    
    class Config:
        from_attributes = True

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str

@router.post("/upload")
async def upload_report(file: UploadFile = File(...), db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    content = await file.read()
    
    # Extract Text
    extracted_text = extract_text_from_file(content, file.filename)
    if not extracted_text or extracted_text.startswith("Error"):
        raise HTTPException(status_code=400, detail="Could not extract text from file.")
        
    # Save Report to DB
    new_report = models.Report(
        user_id=current_user.id,
        filename=file.filename,
        extracted_text=extracted_text
    )
    db.add(new_report)
    db.commit()
    db.refresh(new_report)
    
    # Generate Analysis
    explanation_markdown = generate_report_explanation(extracted_text)
    
    # Simple parse of markdown to split into summary, explanation, recommendations (we'll just save the whole markdown in summary for now to simplify frontend rendering)
    new_analysis = models.Analysis(
        report_id=new_report.report_id,
        summary=explanation_markdown,
        explanation="",
        recommendations=""
    )
    db.add(new_analysis)
    db.commit()
    db.refresh(new_analysis)
    
    return {"report_id": new_report.report_id, "message": "Report uploaded and analyzed successfully."}

@router.get("/", response_model=List[ReportResponse])
def get_reports(db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    reports = db.query(models.Report).filter(models.Report.user_id == current_user.id).all()
    # Convert dates to string for simple JSON serialization if needed, though Pydantic handles datetime
    # We will just return the objects, but pydantic needs datetime field if it's datetime.
    # Let's override upload_date handling just in case by returning a dict list or updating pydantic model.
    # Our ReportResponse uses string for upload_date, let's fix it here
    result = []
    for r in reports:
        result.append({
            "report_id": r.report_id,
            "filename": r.filename,
            "upload_date": r.upload_date.isoformat(),
            "extracted_text": r.extracted_text
        })
    return result

@router.get("/{report_id}/analysis", response_model=AnalysisResponse)
def get_report_analysis(report_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    report = db.query(models.Report).filter(models.Report.report_id == report_id, models.Report.user_id == current_user.id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    analysis = db.query(models.Analysis).filter(models.Analysis.report_id == report_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
        
    return analysis

@router.post("/{report_id}/chat", response_model=ChatResponse)
def chat(report_id: int, request: ChatRequest, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    report = db.query(models.Report).filter(models.Report.report_id == report_id, models.Report.user_id == current_user.id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    reply = chat_with_report(report.extracted_text, request.message)
    return {"reply": reply}
