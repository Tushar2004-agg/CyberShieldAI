from fastapi import Header, HTTPException
from app.utils.jwt_handler import decode_token


def get_current_user_id(
    authorization: str = Header(None)
):
    print("AUTH HEADER =", authorization)

    if not authorization:
        raise HTTPException(
            status_code=401,
            detail="Authorization header missing"
        )

    token = authorization.replace(
        "Bearer ",
        ""
    )

    payload = decode_token(token)

    if not payload:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    return payload["user_id"]