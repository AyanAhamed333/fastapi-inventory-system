from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.db.database import get_db
from app.models.product import Product as ProductModel
from app.models.user import User
from app.schemas.product import Product, ProductCreate
from app.core.dependencies import get_current_user, get_current_active_admin

router = APIRouter(
    prefix="/product",
    tags=["Products"]
)

@router.get("s", response_model=List[Product])  # Handles /products
def get_all_products(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return db.query(ProductModel).all()

@router.get("/{id}", response_model=Product)
def get_product_by_id(id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_product = db.query(ProductModel).filter(ProductModel.id == id).first()
    if db_product:
        return db_product
    raise HTTPException(status_code=404, detail="Product not found")

@router.post("", response_model=Product)
def add_product(product: ProductCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_admin)):
    db_product = ProductModel(**product.model_dump())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@router.put("", response_model=Product)
def update_product(id: int, product: ProductCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_admin)):
    db_product = db.query(ProductModel).filter(ProductModel.id == id).first()
    if db_product:
        db_product.name = product.name
        db_product.desc = product.desc
        db_product.price = product.price
        db_product.quantity = product.quantity
        db.commit()
        db.refresh(db_product)
        return db_product
    raise HTTPException(status_code=404, detail="No product found")

@router.delete("")
def delete_product(id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_active_admin)):
    db_product = db.query(ProductModel).filter(ProductModel.id == id).first()
    if db_product:
        db.delete(db_product)
        db.commit()
        return {"message": "Product Deleted"}
    raise HTTPException(status_code=404, detail="No product found")
