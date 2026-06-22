from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.ml.predict import predict_email
from app.database.database import get_db
from app.models.scan_history import ScanHistory
from app.utils.auth import get_current_user_id

router = APIRouter(
    prefix="/phishing",
    tags=["Phishing Detection"]
)

class EmailInput(BaseModel):
    content: str


@router.post("/analyze")
def analyze_email(
    data: EmailInput,
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user_id)
):

    result = predict_email(data.content)

    threat = (
        "PHISHING"
        if result["prediction"] == 0
        else "SAFE"
    )

    confidence = round(
        result["confidence"] * 100,
        2
    )

    new_scan = ScanHistory(
        user_id=user_id,
        scan_type="EMAIL",
        input_text=data.content,
        result=threat,
        confidence=str(confidence)
    )

    db.add(new_scan)
    db.commit()

    return {
        "threat_level": threat,
        "confidence": confidence
    }