from pydantic import BaseModel


class BasisPengetahuanBase(BaseModel):
    ular_kode: str
    ciri_kode: str
    cf_pakar: float
    is_active: bool = True


class BasisPengetahuanCreate(BasisPengetahuanBase):
    pass


class BasisPengetahuanResponse(BasisPengetahuanBase):
    id: int

    class Config:
        from_attributes = True
