from fastapi import APIRouter, Depends
from pydantic import BaseModel
from urllib.parse import urlparse
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.scan_history import ScanHistory
from app.utils.auth import get_current_user_id

router = APIRouter(
    prefix="/url",
    tags=["URL Scanner"]
)

class URLInput(BaseModel):
    url: str


@router.post("/analyze")
def analyze_url(
    data: URLInput,
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user_id)
):
    score = 0
    reasons = []

    url = data.url.lower()

    if url.startswith("http://"):
        score += 30
        reasons.append("Uses HTTP instead of HTTPS")

    suspicious_words = [
        "login",
        "verify",
        "secure",
        "update",
        "bank",
        "account"
    ]

    for word in suspicious_words:
        if word in url:
            score += 10
            reasons.append(
                f"Suspicious keyword found: {word}"
            )

    domain = urlparse(url).netloc

    if len(domain) > 30:
        score += 20
        reasons.append(
            "Unusually long domain name"
        )

    if score >= 50:
        risk = "HIGH"
    elif score >= 20:
        risk = "MEDIUM"
    else:
        risk = "LOW"

    # Save URL Scan History
    new_scan = ScanHistory(
        user_id=user_id,
        scan_type="URL",
        input_text=data.url,
        result=risk,
        confidence=str(score)
    )

    db.add(new_scan)
    db.commit()

    return {
        "risk_level": risk,
        "risk_score": score,
        "reasons": reasons
    }