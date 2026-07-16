from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.admin import Admin
from app.models.ular import Ular
from app.models.ciri import Ciri
from app.models.rule import BasisPengetahuan
from app.schemas.admin import LoginRequest, TokenResponse, AdminResponse
from app.core.auth import verify_password, create_access_token, get_current_admin

router = APIRouter(prefix="/api/admin", tags=["Admin"])


@router.post("/login", response_model=TokenResponse)
def login_for_access_token(req: LoginRequest, db: Session = Depends(get_db)):
    admin = db.query(Admin).filter(Admin.username == req.username).first()
    if not admin or not verify_password(req.password, admin.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Username atau password salah",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(data={"sub": admin.username})
    return {"access_token": access_token, "token_type": "bearer", "admin_nama": admin.nama_lengkap}


@router.get("/me", response_model=AdminResponse)
def read_admin_me(current_admin: Admin = Depends(get_current_admin)):
    return current_admin


@router.get("/statistik")
def get_statistik(current_admin: Admin = Depends(get_current_admin), db: Session = Depends(get_db)):
    total_ular = db.query(Ular).count()
    total_ciri = db.query(Ciri).count()
    total_rules = db.query(BasisPengetahuan).count()
    return {
        "total_ular": total_ular,
        "total_ciri": total_ciri,
        "total_rules": total_rules
    }
