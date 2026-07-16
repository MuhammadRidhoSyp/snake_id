from sqlalchemy import Column, Integer, String, Boolean
from sqlalchemy.orm import relationship
from app.database import Base


class Ciri(Base):
    __tablename__ = "ciri"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    kode = Column(String(10), unique=True, index=True, nullable=False)
    nama = Column(String(200), nullable=False)
    kategori = Column(String(100), nullable=False)
    is_active = Column(Boolean, default=True)

    aturan = relationship("BasisPengetahuan", back_populates="ciri", cascade="all, delete-orphan")
