# Ayan Inventory

Hey! This is my submission for the Backend Developer Intern assessment. 

It's a full-stack inventory management system built to handle user authentication, role-based access control, and standard CRUD operations for managing products. I focused heavily on making the backend scalable and secure while keeping the frontend simple and intuitive.

## Features I Built
- **JWT Authentication:** Secure user registration and login using JWTs and `bcrypt` password hashing.
- **Role-Based Access (RBAC):**
  - Standard users can only view the product dashboard.
  - Admin users have full access to add, edit, and delete products.
- **RESTful API:** Clean, version-ready CRUD endpoints.
- **React Frontend:** A simple UI that connects to the backend APIs, handles tokens properly, and conditionally renders elements based on user roles.

## Tech Stack
- **Backend:** Python, FastAPI, SQLAlchemy, MySQL
- **Frontend:** React.js, Axios

---

## How to Run It Locally

You'll need two terminal windows to run both the backend and frontend at the same time.

### 1. Database Setup & Schema
First, make sure you have MySQL running locally on port 3306. Create a database called `ayan`:
```sql
CREATE DATABASE ayan;
```

**Database Schema:**
Here is the schema for our entities (Users and Products):
```mermaid
erDiagram
    USERS {
        int id PK
        string email UK "unique"
        string hashed_password
        string role "admin or user"
    }
    PRODUCT {
        int id PK
        string name
        string desc
        float price
        int quantity
    }
```

*(Note: Ensure you copy `.env.example` to `.env` and fill in your MySQL credentials!)*

### 2. Backend Setup
Open a terminal in the root directory, activate a virtual environment, and install the requirements:
```bash
# Activate your virtual environment (assuming it's called 'myenv')
.\myenv\Scripts\activate

# Install the necessary packages
pip install fastapi uvicorn sqlalchemy pymysql passlib[bcrypt] python-jose[cryptography] python-multipart "bcrypt<4.0.0"

# Start the server
uvicorn app.main:app --reload
```
The API will be live at `http://127.0.0.1:8000`. (You can view the auto-generated Swagger docs at `/docs`).

### 3. Frontend Setup
Open a second terminal, jump into the `frontend` folder, install the node modules, and start React:
```bash
cd frontend
npm install
npm start
```
This will open up `http://localhost:3000` in your browser.

---

## Scalability Note

As requested, I wanted to quickly touch on how this project is structured for future scalability:

1. **Modular Architecture:** I made sure not to dump everything into a single `main.py` file. I split the codebase into distinct layers (`core/`, `models/`, `schemas/`, `routers/`, `db/`). If we need to add new entities (like Orders or Customers), we just drop them into the respective folders without breaking anything.
2. **Stateless Auth:** By using JWT tokens, the backend doesn't store session data. This means if we ever need to load balance the app across multiple servers, we don't have to worry about sticky sessions.
3. **Database Flexibility:** I used SQLAlchemy ORM. While I'm currently connected to MySQL, switching to PostgreSQL or adding read replicas down the line would just require tweaking the connection string rather than rewriting raw SQL queries.
4. **Future Improvements:** If the app scales up significantly, my next steps would be implementing a Redis caching layer for the `GET /products` endpoint and Dockerizing the backend/frontend for easier containerized deployments.
