from datetime import datetime


def user_document(email: str, hashed_password: str) -> dict:
    return {
        "email": email,
        "hashed_password": hashed_password,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
    }
