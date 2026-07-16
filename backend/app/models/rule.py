from sqlalchemy import Column, ForeignKey, Integer, String, Float, Boolean
from sqlalchemy.orm import relationship
from app.database import Base


class BasisPengetahuan(Base):
    __tablename__ = "basis_pengetahuan"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    ular_kode = Column(String(10), ForeignKey("ular.kode", ondelete="CASCADE"), nullable=False)
    ciri_kode = Column(String(10), ForeignKey("ciri.kode", ondelete="CASCADE"), nullable=False)
    cf_pakar = Column(Float, nullable=False)
    is_active = Column(Boolean, default=True)

    ular = relationship("Ular", back_populates="aturan")
    ciri = relationship("Ciri", back_populates="aturan")
