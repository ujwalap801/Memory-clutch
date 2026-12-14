# Environment Variables

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Proposed configuration contract
Names are defaults, to be validated during implementation. No actual secrets included.
```dotenv
NODE_ENV=development
PORT=3000
WEB_ORIGIN=http://localhost:5173
DATABASE_URL=
REDIS_URL=
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=
QDRANT_COLLECTION=
JWT_SECRET=
TOKEN_ENCRYPTION_KEY=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_LOGIN_CALLBACK_URL=
GOOGLE_CALENDAR_CALLBACK_URL=
AI_GENERATION_PROVIDER=
AI_GENERATION_MODEL=
AI_GENERATION_API_KEY=
AI_EMBEDDING_PROVIDER=
AI_EMBEDDING_MODEL=
AI_EMBEDDING_API_KEY=
AI_EMBEDDING_DIMENSION=
AI_TRANSCRIPTION_PROVIDER=
AI_TRANSCRIPTION_MODEL=
AI_TRANSCRIPTION_API_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
BREVO_API_KEY=
```
Web: VITE_API_BASE_URL only; never expose provider secrets via VITE_ variables. Validate required variables per enabled feature at startup. Store local secrets in ignored .env; deployment secrets in host settings. Use separate credentials per environment. Optional integrations disabled when missing; required auth/database configuration fails fast.
