from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models.admin import Admin
from app.models.rule import BasisPengetahuan
from app.schemas.rule import BasisPengetahuanCreate, BasisPengetahuanResponse
from app.core.auth import get_current_admin

router = APIRouter(prefix="/api/admin", tags=["Rules"])


@router.get("/rules", response_model=List[BasisPengetahuanResponse])
def admin_get_rules(current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    return db.query(BasisPengetahuan).all()


@router.post("/rules", response_model=BasisPengetahuanResponse, status_code=status.HTTP_201_CREATED)
def admin_create_rule(req: BasisPengetahuanCreate, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    existing = db.query(BasisPengetahuan).filter(
        BasisPengetahuan.ular_kode == req.ular_kode,
        BasisPengetahuan.ciri_kode == req.ciri_kode
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Aturan untuk kombinasi Ular dan Ciri ini sudah ada")
    rule = BasisPengetahuan(**req.dict())
    db.add(rule)
    db.commit()
    db.refresh(rule)
    return rule


@router.put("/rules/{id}", response_model=BasisPengetahuanResponse)
def admin_update_rule(id: int, req: BasisPengetahuanCreate, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    rule = db.query(BasisPengetahuan).filter(BasisPengetahuan.id == id).first()
    if not rule:
        raise HTTPException(status_code=404, detail="Aturan tidak ditemukan")
    update_data = req.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(rule, key, value)
    db.commit()
    db.refresh(rule)
    return rule


@router.delete("/rules/{id}")
def admin_delete_rule(id: int, current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    rule = db.query(BasisPengetahuan).filter(BasisPengetahuan.id == id).first()
    if not rule:
        raise HTTPException(status_code=404, detail="Aturan tidak ditemukan")
    db.delete(rule)
    db.commit()
    return {"message": f"Aturan {id} berhasil dihapus"}
