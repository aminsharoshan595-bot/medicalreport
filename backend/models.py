from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)

    reports = relationship("Report", back_populates="owner")

class Report(Base):
    __tablename__ = "reports"
    
    report_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    filename = Column(String)
    upload_date = Column(DateTime, default=datetime.datetime.utcnow)
    extracted_text = Column(Text)
    
    owner = relationship("User", back_populates="reports")
    analysis = relationship("Analysis", back_populates="report", uselist=False)

class Analysis(Base):
    __tablename__ = "ai_analysis"
    
    analysis_id = Column(Integer, primary_key=True, index=True)
    report_id = Column(Integer, ForeignKey("reports.report_id"))
    summary = Column(Text)
    explanation = Column(Text)
    recommendations = Column(Text)
    
    report = relationship("Report", back_populates="analysis")
