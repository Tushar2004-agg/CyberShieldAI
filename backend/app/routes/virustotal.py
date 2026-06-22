import os
import requests

from fastapi import APIRouter
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

router = APIRouter(
    prefix="/virustotal",
    tags=["VirusTotal"]
)

API_KEY = os.getenv("VIRUSTOTAL_API_KEY")


class URLInput(BaseModel):
    url: str


@router.post("/scan")
def scan_url(data: URLInput):

    headers = {
        "x-apikey": API_KEY
    }

    response = requests.post(
        "https://www.virustotal.com/api/v3/urls",
        headers=headers,
        data={"url": data.url}
    )

    if response.status_code != 200:
        return {
            "error": "VirusTotal submission failed"
        }

    analysis_id = response.json()["data"]["id"]

    report = requests.get(
        f"https://www.virustotal.com/api/v3/analyses/{analysis_id}",
        headers=headers
    )

    data = report.json()

    stats = data["data"]["attributes"]["stats"]

    malicious = stats["malicious"]
    suspicious = stats["suspicious"]
    harmless = stats["harmless"]
    undetected = stats["undetected"]

    verdict = (
        "MALICIOUS"
        if malicious > 0 or suspicious > 0
        else "SAFE"
    )

    return {
        "url": data["data"]["attributes"]["url"],
        "malicious": malicious,
        "suspicious": suspicious,
        "harmless": harmless,
        "undetected": undetected,
        "verdict": verdict
    }