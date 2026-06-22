from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.scan_history import ScanHistory
from app.utils.auth import get_current_user_id

router = APIRouter(
    prefix="/history",
    tags=["Scan History"]
)


@router.get("/")
def get_history(
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user_id)
):

    scans = (
        db.query(ScanHistory)
        .filter(
            ScanHistory.user_id == user_id
        )
        .order_by(
            ScanHistory.created_at.desc()
        )
        .all()
    )

    return [
        {
            "id": scan.id,
            "scan_type": scan.scan_type,
            "result": scan.result,
            "confidence": scan.confidence,
            "created_at": scan.created_at
        }
        for scan in scans
    ]