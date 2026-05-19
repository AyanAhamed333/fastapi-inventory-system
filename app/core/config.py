import os
from dotenv import load_dotenv

load_dotenv()

# To generate a new secret key:
# openssl rand -hex 32
SECRET_KEY = os.getenv("SECRET_KEY", "b3c8f8b0d4f5d2b7c4d5f8b9e6c7f8a9d0c1b2a3f4e5d6c7b8a9d0e1f2b3c4d5")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30
