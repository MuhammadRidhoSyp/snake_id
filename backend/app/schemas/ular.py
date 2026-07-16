from pydantic import BaseModel
from typing import Optional


class UlarBase(BaseModel):
    kode: str
    nama_latin: str
    nama_lokal: str
    suku: str
    habitat: str = ""
    berbisa: bool = False
    is_active: bool = True


class UlarCreate(UlarBase):
    pass


class UlarUpdate(BaseModel):
    nama_latin: Optional[str] = None
    nama_lokal: Optional[str] = None
    suku: Optional[str] = None
    habitat: Optional[str] = None
    berbisa: Optional[bool] = None
    is_active: Optional[bool] = None


class UlarResponse(UlarBase):
    id: int

    class Config:
        from_attributes = True
