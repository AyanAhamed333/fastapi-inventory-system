from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db.database import engine, Base
from app.routers import product, auth

app = FastAPI(title="Scalable Product API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables in the database
Base.metadata.create_all(bind=engine)

# Include routers
app.include_router(auth.router, prefix="/api/v1")
app.include_router(product.router, prefix="/api/v1")

@app.get("/")
def root():
    return {"message": "Welcome to FastAPI Scalable Project"}
