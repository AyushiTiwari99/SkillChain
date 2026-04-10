import os
import json
import random
from datetime import datetime, timezone

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
import google.genai as genai

from auth import create_access_token, require_role
from blockchain import verify_certificate
from database import get_user
from models import (
    CertificateData,
    IssueCertificateRequest,
    IssueCertificateResponse,
    LoginRequest,
    LoginResponse,
    SkillSuggestion,
    SuggestSkillsRequest,
)

load_dotenv()

app = FastAPI(title="SkillChain Backend", version="1.0.0")
gemini_api_key = os.getenv("GEMINI_API_KEY", "")
MOCK_CERTIFICATES_DB: dict[int, dict] = {}
NEXT_TOKEN_ID = 1

frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:4200")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_origin, "http://localhost:4200", "http://127.0.0.1:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check() -> dict:
    return {"status": "ok"}


@app.post("/auth/login", response_model=LoginResponse)
def login(payload: LoginRequest) -> LoginResponse:
    username = payload.username.strip()
    password = payload.password.strip()

    user = get_user(username)
    if not user or user.password != password:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
        )

    token = create_access_token(username=user.username, role=user.role, wallet=user.wallet)
    return LoginResponse(access_token=token, token_type="bearer", role=user.role, wallet=user.wallet)


@app.post("/certificate/issue", response_model=IssueCertificateResponse)
def issue_certificate(
    payload: IssueCertificateRequest,
    current_user: dict = Depends(require_role(["institution"])),
) -> IssueCertificateResponse:
    global NEXT_TOKEN_ID

    token_id = NEXT_TOKEN_ID
    NEXT_TOKEN_ID += 1

    issued_date = int(datetime.now(timezone.utc).timestamp())
    MOCK_CERTIFICATES_DB[token_id] = {
        "tokenId": token_id,
        "studentName": payload.student_name,
        "courseName": payload.course_name,
        "grade": payload.grade,
        "walletAddress": payload.student_wallet,
        "issuedDate": issued_date,
        "institution": current_user.get("sub", "SkillChain Institution"),
    }

    return IssueCertificateResponse(
        tokenId=token_id,
        message="Certificate minted successfully",
        studentName=payload.student_name,
        courseName=payload.course_name,
    )


@app.get("/certificate/verify/{token_id}", response_model=CertificateData)
def verify_certificate_route(
    token_id: int,
    current_user: dict = Depends(require_role(["institution", "student", "employer"])),
) -> CertificateData:
    try:
        certificate = verify_certificate(token_id)
    except Exception as exc:
        raise HTTPException(status_code=404, detail=f"Certificate not found: {str(exc)}") from exc

    return CertificateData(
        tokenId=certificate["token_id"],
        studentName=certificate["student_name"],
        courseName=certificate["course_name"],
        grade=certificate["grade"],
        issuedDate=certificate["issued_date"],
        institution=certificate["institution"],
        holder=certificate["holder"],
        isRevoked=certificate["is_revoked"],
        isValid=certificate["is_valid"],
    )


@app.get("/certificate/public/verify/{token_id}", response_model=CertificateData)
def verify_certificate_public_route(token_id: int) -> CertificateData:
    record = MOCK_CERTIFICATES_DB.get(token_id)
    if not record:
        raise HTTPException(status_code=404, detail="Certificate not found")

    return CertificateData(
        tokenId=record["tokenId"],
        studentName=record["studentName"],
        courseName=record["courseName"],
        grade=record["grade"],
        issuedDate=record["issuedDate"],
        institution=record.get("institution", "SkillChain Institution"),
        holder=record["walletAddress"],
        isRevoked=False,
        isValid=True,
    )


@app.get("/certificate/student/{wallet}", response_model=list[CertificateData])
def get_student_certificates_route(
    wallet: str,
    current_user: dict = Depends(require_role(["institution", "student", "employer"])),
) -> list[CertificateData]:
    if current_user["role"] == "student" and current_user.get("wallet", "").lower() != wallet.lower():
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Students can only view their own certificates",
        )

    matching_records = [
        record for record in MOCK_CERTIFICATES_DB.values() if record["walletAddress"].lower() == wallet.lower()
    ]
    # Demo mode fallback: if no wallet-specific certificates exist, return all minted certificates.
    selected_records = matching_records if matching_records else list(MOCK_CERTIFICATES_DB.values())

    return [
        CertificateData(
            tokenId=item["tokenId"],
            studentName=item["studentName"],
            courseName=item["courseName"],
            grade=item["grade"],
            issuedDate=item["issuedDate"],
            institution=item.get("institution", "SkillChain Institution"),
            holder=item["walletAddress"],
            isRevoked=False,
            isValid=True,
        )
        for item in selected_records
    ]


@app.post("/ai/suggest-skills", response_model=list[SkillSuggestion])
def suggest_skills(
    payload: SuggestSkillsRequest,
    current_user: dict = Depends(require_role(["institution", "student", "employer"])),
) -> list[SkillSuggestion]:
    print("AI suggest-skills request:", payload.model_dump(), flush=True)
    certificate_names = payload.certificates

    fallback_pool = [
        {"title": "Solidity Advanced", "description": "Advanced smart contract patterns"},
        {"title": "DeFi Protocols", "description": "Master Uniswap and Aave"},
        {"title": "Web3 Security", "description": "Smart contract auditing"},
        {"title": "IPFS Storage", "description": "Decentralized file storage"},
        {"title": "Zero Knowledge Proofs", "description": "Privacy preserving computation"},
        {"title": "Layer 2 Scaling", "description": "Optimism and Arbitrum development"},
    ]

    def fallback_suggestions() -> list[SkillSuggestion]:
        return [SkillSuggestion(**item) for item in random.sample(fallback_pool, 3)]

    prompt = (
        f"Student has these certificates: {certificate_names}. "
        "Suggest exactly 3 next skills to learn in Web3/Blockchain. "
        "Return JSON array only like this:\n"
        "[\n"
        '  {"title": "skill name", "description": "one line description"},\n'
        '  {"title": "skill name", "description": "one line description"},\n'
        '  {"title": "skill name", "description": "one line description"}\n'
        "]"
    )

    if not gemini_api_key:
        return fallback_suggestions()

    try:
        client = genai.Client(api_key=gemini_api_key)
        response = client.models.generate_content(
            model="gemini-2.0-flash",
            contents=prompt,
        )
        print("Gemini raw response:", response.text, flush=True)
        raw_text = (response.text or "").strip()
        cleaned = raw_text.replace("```json", "").replace("```", "").strip()
        parsed = json.loads(cleaned)

        suggestions = [SkillSuggestion(**item) for item in parsed][:3]
        if len(suggestions) < 3:
            raise ValueError("Gemini returned fewer than 3 suggestions")
        return suggestions
    except Exception as e:
        print("Gemini error:", str(e), flush=True)
        return fallback_suggestions()
