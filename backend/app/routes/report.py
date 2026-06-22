from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.scan_history import ScanHistory
from app.reports.report_generator import generate_report

router = APIRouter(
    prefix="/report",
    tags=["Reports"]
)


@router.get("/generate")
def create_report(
    db: Session = Depends(get_db)
):

    latest_scan = (
        db.query(ScanHistory)
        .order_by(ScanHistory.id.desc())
        .first()
    )

    if not latest_scan:
        return {
            "message": "No scan history found"
        }

    file_path = generate_report(
        "security_report.pdf",
        latest_scan.result,
        float(latest_scan.confidence)
    )

    return FileResponse(
        file_path,
        media_type="application/pdf",
        filename="CyberShield_Report.pdf"
    )