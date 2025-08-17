# TalentBridge – Recruitment Agency (Render-ready)

**Stack:** Next.js 14 (TS) · Prisma + PostgreSQL · NextAuth (Admin) · Tailwind · S3/R2 uploads · SendGrid email · Twilio WhatsApp  
**Features:** Jobs + Apply + Biodata · Admin Inbox + Pipeline + CSV · Candidate Login · Employer Mini-Portal

## Local Dev
```bash
npm i
cp .env.example .env
docker-compose up -d
npm run db:migrate
npm run db:seed
npm run dev
```
Open http://localhost:3000

## Render Deploy (Blueprint)
1. Push to GitHub.
2. In Render: **New → Blueprint** → pick the repo (uses `render.yaml`).
3. Set env vars on the Web service:
   - Core: `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`
   - Email: `SENDGRID_API_KEY`, `FROM_EMAIL`, `ADMIN_NOTIFY_EMAIL`
   - WhatsApp: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM`
   - Uploads (optional): `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` (+ R2: `S3_ENDPOINT`, `S3_PUBLIC_BASE_URL`, `S3_FORCE_PATH_STYLE=true`)
4. Open a shell → `npm run db:migrate && npm run db:seed`.
5. Go to `/admin` and log in with `SEED_ADMIN_*` (then change).

## Routes
- Public: `/` (jobs + biodata), `/uploads/<key>` (dev files)
- Admin: `/admin`, `/admin/login`
- Candidate: `/candidate/signup`, `/candidate/login`, `/candidate/dashboard`
- Employer: `/employer/<shareToken>` (read-only shortlist)

## Notifications
- **Admin email** on new application (SendGrid).
- **Candidate email + WhatsApp** on status change.
