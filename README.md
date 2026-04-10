# SkillChain

SkillChain is a Web3 NFT Certificate Platform that issues, verifies, and manages academic certificates on Polygon Mumbai using an ERC-721 smart contract.

Team name: **SkillChain**

## Tech Stack

- Frontend: Angular 17 + Ethers.js
- Backend: FastAPI + Web3.py + JWT
- Smart Contracts: Solidity (OpenZeppelin ERC-721)
- Blockchain: Polygon Mumbai testnet
- AI: Gemini API for skill recommendations

## Project Structure

```text
SkillChain/
├── backend/
├── contracts/
├── frontend/
└── docker-compose.yml
```

## Setup Instructions

### 1) Smart Contract

```bash
cd contracts
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network mumbai
```

Update deployed address in:
- `contracts/.env` (`CONTRACT_ADDRESS` equivalent for your flow)
- `backend/.env` (`CONTRACT_ADDRESS`)
- `frontend/skillchain-app/src/environments/environment.ts` (`contractAddress`)

### 2) Backend

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Set values in `backend/.env`:
- `MUMBAI_RPC_URL`
- `CONTRACT_ADDRESS`
- `PRIVATE_KEY`
- `JWT_SECRET`
- `GEMINI_API_KEY`

### 3) Frontend

```bash
cd frontend/skillchain-app
npm install
npm start
```

Edit `src/environments/environment.ts`:
- `apiBaseUrl`
- `contractAddress`
- `thirdwebClientId`

## API Endpoints

### Auth

- `POST /auth/login`

### Certificate

- `POST /certificate/issue` (institution only)
- `GET /certificate/verify/{tokenId}` (authenticated roles)
- `GET /certificate/public/verify/{tokenId}` (public)
- `GET /certificate/student/{wallet}` (authenticated roles)

### AI

- `POST /ai/suggest-skills` (authenticated roles)
  - Input: list of certificates
  - Output: 3 suggested skills with descriptions

## Frontend Routes

- `/login`
- `/institution`
- `/student`
- `/employer`
- `/verify/:tokenId` (public verification link)

## Docker Deployment

Run both frontend and backend:

```bash
docker compose up --build
```

- Frontend: [http://localhost:4200](http://localhost:4200)
- Backend: [http://localhost:8000](http://localhost:8000)

## Vercel Deployment (Frontend)

- `vercel.json` is included in `frontend/skillchain-app/`
- Build command: `npm run build`
- Output directory: `dist/skillchain-app`

## Production Notes

- Replace all placeholder secrets and keys before deployment.
- Never commit real private keys or production API secrets.
- Use a proper database for users/auth in production (current setup uses sample in-memory users).
