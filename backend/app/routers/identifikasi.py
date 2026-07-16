from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.identifikasi import IdentifikasiRequest
from app.services.inference import calculate_cf

router = APIRouter(tags=["Identifikasi"])


@router.post("/api/identifikasi")
def identifikasi(req: IdentifikasiRequest, db: Session = Depends(get_db)):
    hasil = calculate_cf(db, req.gejala)
    return {"hasil": hasil}
