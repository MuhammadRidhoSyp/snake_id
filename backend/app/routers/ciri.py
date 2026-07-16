from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models.admin import Admin
from app.models.ciri import Ciri
from app.schemas.ciri import CiriCreate, CiriResponse
from app.core.auth import get_current_admin

router = APIRouter(tags=["Ciri"])


# --- PUBLIC ---
@router.get("/api/ciri", response_model=List[CiriResponse])
def get_ciri(db: Session = Depends(get_db)):
    return db.query(Ciri).filter(Ciri.is_active == True).all()


# --- ADMIN ---
@router.get("/api/admin/ciri", response_model=List[CiriResponse])
def admin_get_ciri(current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    return db.query(Ciri).all()


@router.post("/api/admin/ciri", response_model=CiriResponse, status_code=status.HTTP_201_CREATED)
def admin_create_ciri(req: CiriCreate, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    if db.query(Ciri).filter(Ciri.kode == req.kode).first():
        raise HTTPException(status_code=400, detail="Kode ciri sudah digunakan")
    ciri = Ciri(**req.dict())
    db.add(ciri)
    db.commit()
    db.refresh(ciri)
    return ciri


@router.put("/api/admin/ciri/{kode}", response_model=CiriResponse)
def admin_update_ciri(kode: str, req: CiriCreate, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    ciri = db.query(Ciri).filter(Ciri.kode == kode).first()
    if not ciri:
        raise HTTPException(status_code=404, detail="Ciri tidak ditemukan")
    update_data = req.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(ciri, key, value)
    db.commit()
    db.refresh(ciri)
    return ciri


@router.delete("/api/admin/ciri/{kode}")
def admin_delete_ciri(kode: str, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    ciri = db.query(Ciri).filter(Ciri.kode == kode).first()
    if not ciri:
        raise HTTPException(status_code=404, detail="Ciri tidak ditemukan")
    db.delete(ciri)
    db.commit()
    return {"message": f"Ciri {kode} berhasil dihapus"}
