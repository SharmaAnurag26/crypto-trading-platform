from fastapi import APIRouter, HTTPException
from app.db.mongodb import users_collection
from app.core.security import hash_password, verify_password, create_token

router = APIRouter()

@router.post("/register")
async def register(user: dict):
    existing = await users_collection.find_one({"email": user["email"]})
    if existing:
        raise HTTPException(status_code=400, detail="User exists")

    user["password"] = hash_password(user["password"])
    user["balance"] = {"USDT": 10000, "BTC": 0}

    await users_collection.insert_one(user)
    return {"msg": "User created"}

@router.post("/login")
async def login(user: dict):
    db_user = await users_collection.find_one({"email": user["email"]})

    if not db_user or not verify_password(user["password"], db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token({"user_id": str(db_user["_id"])})
    return {"access_token": token}