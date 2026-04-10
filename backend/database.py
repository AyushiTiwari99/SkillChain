from models import UserRecord


USERS_DB: dict[str, UserRecord] = {
    "institution1": UserRecord(
        username="institution1",
        password="institution123",
        role="institution",
        wallet="0x1111111111111111111111111111111111111111",
    ),
    "student1": UserRecord(
        username="student1",
        password="student123",
        role="student",
        wallet="0x2222222222222222222222222222222222222222",
    ),
    "employer1": UserRecord(
        username="employer1",
        password="employer123",
        role="employer",
        wallet="0x3333333333333333333333333333333333333333",
    ),
}


def get_user(username: str) -> UserRecord | None:
    return USERS_DB.get(username)
