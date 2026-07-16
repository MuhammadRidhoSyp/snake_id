from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine
from app.models import Admin, Ular, Ciri, BasisPengetahuan  # noqa: F401 — ensure tables are registered
from app.database import Base
from app.seed import seed_data

from app.routers import admin, ular, ciri, rule, identifikasi

app = FastAPI(title="Sistem Pakar Identifikasi Ular API")

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)
    seed_data()


@app.get("/")
def read_root():
    return {"message": "Sistem Pakar Identifikasi Ular API"}


# Include routers
app.include_router(admin.router)
app.include_router(ular.router)
app.include_router(ciri.router)
app.include_router(rule.router)
app.include_router(identifikasi.router)
