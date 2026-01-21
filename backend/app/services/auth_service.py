from fastapi import HTTPException, status
from bson import ObjectId
from app.utils.password import hash_password, verify_password
from app.models.user_model import user_document
from app.auth.jwt_handler import create_access_token


class AuthService:
    def __init__(self, db):
        self.users = db.users

    def register_user(self, email: str, password: str):
        if self.users.find_one({"email": email}):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered",
            )

        hashed_pw = hash_password(password)
        user = user_document(email, hashed_pw)
        result = self.users.insert_one(user)

        return {
            "id": str(result.inserted_id),
            "email": email,
        }

    def authenticate_user(self, email: str, password: str):
        user = self.users.find_one({"email": email})
        if not user or not verify_password(password, user["hashed_password"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        token = create_access_token(subject=str(user["_id"]))

        return {
            "access_token": token,
            "token_type": "bearer",
        }
