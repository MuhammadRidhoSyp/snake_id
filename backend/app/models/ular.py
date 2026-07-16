from sqlalchemy import Column, Integer, String, Text, Boolean
from sqlalchemy.orm import relationship
from app.database import Base


class Ular(Base):
    __tablename__ = "ular"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    kode = Column(String(10), unique=True, index=True, nullable=False)
    nama_latin = Column(String(100), nullable=False)
    nama_lokal = Column(String(100), nullable=False)
    suku = Column(String(50))
    habitat = Column(Text)
    berbisa = Column(Boolean, default=False)
    is_active = Column(Boolean, default=True)

    aturan = relationship("BasisPengetahuan", back_populates="ular", cascade="all, delete-orphan")
