from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from bson import ObjectId
from jose import jwt, JWTError

from app.schemas.user import UserRegister, UserLogin
from app.database import users_collection
from app.utils.auth import hash_password, verify_password, create_access_token

router = APIRouter()

# 🔐 JWT Config
SECRET_KEY = "your_secret_key"
ALGORITHM = "HS256"

security = HTTPBearer()


# ✅ REGISTER
@router.post("/register")
def register(user: UserRegister):

    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already exists")

    hashed_pwd = hash_password(user.password)

    users_collection.insert_one({
        "name": user.name,
        "email": user.email,
        "password": hashed_pwd
    })

    return {"message": "User registered successfully"}


# 🔑 LOGIN (UPDATED ✅)
@router.post("/login")
def login(user: UserLogin):

    db_user = users_collection.find_one({"email": user.email})

    if not db_user:
        raise HTTPException(status_code=401, detail="User not found")

    if not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid password")

    token = create_access_token({"user_id": str(db_user["_id"])})

    return {
        "access_token": token,
        "user_id": str(db_user["_id"])   # ✅ VERY IMPORTANT
    }


# 🔒 GET CURRENT USER
def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")


# 👤 PROTECTED ROUTE
@router.get("/me")
def get_me(user=Depends(get_current_user)):
    user_id = user.get("user_id")

    if not user_id or not ObjectId.is_valid(user_id):
        raise HTTPException(status_code=401, detail="Invalid token")

    db_user = users_collection.find_one(
        {"_id": ObjectId(user_id)},
        {"password": 0}
    )

    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    db_user["_id"] = str(db_user["_id"])
    return db_user
