from pydantic import BaseModel
from typing import Optional


class CiriBase(BaseModel):
    kode: str
    nama: str
    kategori: str
    is_active: bool = True


class CiriCreate(CiriBase):
    pass


class CiriUpdate(BaseModel):
    nama: Optional[str] = None
    kategori: Optional[str] = None
    is_active: Optional[bool] = None


class CiriResponse(CiriBase):
    id: int

    class Config:
        from_attributes = True
