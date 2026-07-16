from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models.admin import Admin
from app.models.ular import Ular
from app.schemas.ular import UlarCreate, UlarUpdate, UlarResponse
from app.core.auth import get_current_admin

router = APIRouter(tags=["Ular"])


# --- PUBLIC ---
@router.get("/api/ular", response_model=List[UlarResponse])
def get_ular(db: Session = Depends(get_db)):
    return db.query(Ular).filter(Ular.is_active == True).all()


@router.get("/api/ular/{kode}", response_model=UlarResponse)
def get_ular_detail(kode: str, db: Session = Depends(get_db)):
    ular = db.query(Ular).filter(Ular.kode == kode, Ular.is_active == True).first()
    if not ular:
        raise HTTPException(status_code=404, detail="Ular tidak ditemukan")
    return ular


# --- ADMIN ---
@router.get("/api/admin/ular", response_model=List[UlarResponse])
def admin_get_ular(current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    return db.query(Ular).all()


@router.post("/api/admin/ular", response_model=UlarResponse, status_code=status.HTTP_201_CREATED)
def admin_create_ular(req: UlarCreate, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    if db.query(Ular).filter(Ular.kode == req.kode).first():
        raise HTTPException(status_code=400, detail="Kode ular sudah digunakan")
    ular = Ular(**req.dict())
    db.add(ular)
    db.commit()
    db.refresh(ular)
    return ular


@router.put("/api/admin/ular/{kode}", response_model=UlarResponse)
def admin_update_ular(kode: str, req: UlarUpdate, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    ular = db.query(Ular).filter(Ular.kode == kode).first()
    if not ular:
        raise HTTPException(status_code=404, detail="Ular tidak ditemukan")
    update_data = req.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(ular, key, value)
    db.commit()
    db.refresh(ular)
    return ular


@router.delete("/api/admin/ular/{kode}")
def admin_delete_ular(kode: str, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    ular = db.query(Ular).filter(Ular.kode == kode).first()
    if not ular:
        raise HTTPException(status_code=404, detail="Ular tidak ditemukan")
    if ular.aturan:
        raise HTTPException(status_code=400, detail="Tidak bisa menghapus, ular masih digunakan di basis pengetahuan.")
    db.delete(ular)
    db.commit()
    return {"message": f"Ular {kode} berhasil dihapus"}
