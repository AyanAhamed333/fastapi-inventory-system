from pydantic import BaseModel

class ProductBase(BaseModel):
    name: str
    desc: str
    price: float
    quantity: int

class ProductCreate(ProductBase):
    id: int

class Product(ProductBase):
    id: int

    class Config:
        from_attributes = True
