from pydantic import BaseModel


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    admin_nama: str


class AdminResponse(BaseModel):
    id: int
    username: str
    nama_lengkap: str
    is_active: bool
