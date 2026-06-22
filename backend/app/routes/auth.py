from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.user import User
from app.schemas.user import UserCreate, UserResponse
from app.utils.security import hash_password, verify_password
from app.utils.jwt_handler import create_access_token

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/register", response_model=UserResponse)
def register_user(
    user: UserCreate,
    db: Session = Depends(get_db)
):
    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_user = User(
        username=user.username,
        email=user.email,
        password=hash_password(user.password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


@router.post("/login")
def login_user(
    user: UserCreate,
    db: Session = Depends(get_db)
):
    print("EMAIL RECEIVED:", user.email)

    db_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if db_user:
        print("DB EMAIL:", db_user.email)
    else:
        print("USER NOT FOUND")

    if not db_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid Email"
        )

    password_ok = verify_password(
        user.password,
        db_user.password
    )

    print("PASSWORD CHECK:", password_ok)

    if not password_ok:
        raise HTTPException(
            status_code=401,
            detail="Invalid Password"
        )

    token = create_access_token(
        {
            "sub": db_user.email,
            "user_id": db_user.id
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }

@router.get("/")
def test_auth():
    return {
        "message": "Authentication Route Working"
    }