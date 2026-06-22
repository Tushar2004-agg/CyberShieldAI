from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import engine
from app.database.base import Base
from app.models.user import User
from app.models.scan_history import ScanHistory

from app.routes.auth import router as auth_router
from app.routes.phishing import router as phishing_router
from app.routes.url_scanner import router as url_router
from app.routes.report import router as report_router
from app.routes.history import router as history_router
from app.routes.virustotal import router as vt_router

app = FastAPI(
    title="CyberShield AI",
    version="1.0.0",
    description="AI-Powered Cyber Threat Intelligence & Phishing Detection Platform"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
Base.metadata.create_all(bind=engine)

# Routes
app.include_router(auth_router)
app.include_router(phishing_router)
app.include_router(url_router)
app.include_router(report_router)
app.include_router(history_router)
app.include_router(vt_router)

@app.get("/")
def home():
    return {
        "message": "CyberShield AI Backend Running Successfully",
        "version": "1.0.0"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }