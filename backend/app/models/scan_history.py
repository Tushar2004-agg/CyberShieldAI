from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from datetime import datetime

from app.database.base import Base


class ScanHistory(Base):
    __tablename__ = "scan_history"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    scan_type = Column(String, nullable=False)

    input_text = Column(String, nullable=False)

    result = Column(String, nullable=False)

    confidence = Column(String, nullable=False)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )