from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str
    wallet: str


class IssueCertificateRequest(BaseModel):
    student_wallet: str = Field(..., alias="studentWallet")
    student_name: str = Field(..., alias="studentName")
    course_name: str = Field(..., alias="courseName")
    grade: str

    class Config:
        populate_by_name = True


class IssueCertificateResponse(BaseModel):
    token_id: int = Field(..., alias="tokenId")
    message: str
    student_name: str = Field(..., alias="studentName")
    course_name: str = Field(..., alias="courseName")

    class Config:
        populate_by_name = True


class CertificateData(BaseModel):
    token_id: int = Field(..., alias="tokenId")
    student_name: str = Field(..., alias="studentName")
    course_name: str = Field(..., alias="courseName")
    grade: str
    issued_date: int = Field(..., alias="issuedDate")
    institution: str
    holder: str
    is_revoked: bool = Field(..., alias="isRevoked")
    is_valid: bool = Field(..., alias="isValid")

    class Config:
        populate_by_name = True


class UserRecord(BaseModel):
    username: str
    password: str
    role: str
    wallet: str


class SkillSuggestion(BaseModel):
    title: str
    description: str


class SuggestSkillsRequest(BaseModel):
    certificates: list[str]
