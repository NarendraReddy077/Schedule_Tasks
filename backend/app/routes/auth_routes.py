from fastapi import APIRouter, Depends
from app.schemas.user_schema import UserRegister, UserLogin
from app.database import get_database
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register")
def register_user(payload: UserRegister, db=Depends(get_database)):
    service = AuthService(db)
    return service.register_user(payload.email, payload.password)


@router.post("/login")
def login_user(payload: UserLogin, db=Depends(get_database)):
    service = AuthService(db)
    return service.authenticate_user(payload.email, payload.password)
