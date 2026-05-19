from sqlalchemy import Column, Integer, String, Float
from app.db.database import Base

class Product(Base):
    __tablename__ = "product"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    desc = Column(String(100))
    price = Column(Float)
    quantity = Column(Integer)
