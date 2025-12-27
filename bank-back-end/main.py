
import json
import os
from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

DB_FILE = "db.json"

def read_db():
    if not os.path.exists(DB_FILE):
        return {"users": []}
    with open(DB_FILE, "r") as f:
        return json.load(f)

def write_db(data):
    with open(DB_FILE, "w") as f:
        json.dump(data, f, indent=4)

def find_user(username: str):
    db = read_db()
    for user in db["users"]:
        if user["username"] == username:
            return user
    return None

def authenticate(username: str, password: str):
    user = find_user(username)
    if user and user["password"] == password:
        return user
    return None

app = FastAPI()

# CORS configuration for Next.js frontend
origins = [
    "http://localhost",
    "http://localhost:3000",  # Default Next.js port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def read_root():
    return {"message": "Welcome to the Bank API"}

# Pydantic Models for request bodies
class AuthRequest(BaseModel):
    username: str
    password: str

class DepositRequest(BaseModel):
    username: str
    amount: float

class BankTransferRequest(BaseModel):
    from_username: str
    to_username: str
    amount: float

# Dependency to get current user (for authenticated routes)
async def get_current_user(auth_request: AuthRequest):
    user = authenticate(auth_request.username, auth_request.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user

@app.post("/authenticate")
async def authenticate_user(auth_request: AuthRequest):
    user = authenticate(auth_request.username, auth_request.password)
    if not user:
        raise HTTPException(status_code=400, detail="Invalid username or password")
    return {"message": "Authentication successful", "user": user}

@app.post("/deposit")
async def deposit_funds(deposit_request: DepositRequest, current_user: dict = Depends(get_current_user)):
    if deposit_request.username != current_user["username"]:
        raise HTTPException(status_code=403, detail="Cannot deposit for another user")
    if deposit_request.amount <= 0:
        raise HTTPException(status_code=400, detail="Deposit amount must be positive")

    db = read_db()
    for user in db["users"]:
        if user["username"] == deposit_request.username:
            user["balance"] += deposit_request.amount
            write_db(db)
            return {"message": f"Deposit successful. New balance: {user['balance']}"}
    raise HTTPException(status_code=404, detail="User not found")

@app.post("/bank-transfer")
async def bank_transfer(transfer_request: BankTransferRequest, current_user: dict = Depends(get_current_user)):
    if transfer_request.from_username != current_user["username"]:
        raise HTTPException(status_code=403, detail="Cannot transfer from another user's account")
    if transfer_request.amount <= 0:
        raise HTTPException(status_code=400, detail="Transfer amount must be positive")
    if transfer_request.from_username == transfer_request.to_username:
        raise HTTPException(status_code=400, detail="Cannot transfer to the same account")

    db = read_db()
    from_user = None
    to_user = None

    for user in db["users"]:
        if user["username"] == transfer_request.from_username:
            from_user = user
        if user["username"] == transfer_request.to_username:
            to_user = user
    
    if not from_user:
        raise HTTPException(status_code=404, detail=f"Sender user '{transfer_request.from_username}' not found")
    if not to_user:
        raise HTTPException(status_code=404, detail=f"Receiver user '{transfer_request.to_username}' not found")

    if from_user["balance"] < transfer_request.amount:
        raise HTTPException(status_code=400, detail="Insufficient funds")

    from_user["balance"] -= transfer_request.amount
    to_user["balance"] += transfer_request.amount
    write_db(db)

    return {"message": f"Transfer successful. {from_user['username']} new balance: {from_user['balance']}, {to_user['username']} new balance: {to_user['balance']}"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)