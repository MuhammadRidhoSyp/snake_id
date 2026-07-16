from pydantic import BaseModel
from typing import List


class GejalaInput(BaseModel):
    ciri_kode: str
    cf_user: float


class IdentifikasiRequest(BaseModel):
    gejala: List[GejalaInput]
