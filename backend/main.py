import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import database, models
from auth import router as auth_router
from routers.reports import router as reports_router

# Create database tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="AI Medical Report Explainer API")

# Configure CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(reports_router)

@app.get("/")
def read_root():
    return {"message": "Welcome to AI Medical Report Explainer API"}
