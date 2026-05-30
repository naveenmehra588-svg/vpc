# VetPetCare

VetPetCare is a production-grade full-stack pet care platform that combines veterinary telemedicine, pet pharmacy, ecommerce, subscription commerce, appointment scheduling, pet health records, and operations dashboards.

## Workspace structure

- `frontend/` — Next.js 15 App Router customer app with SEO, ecommerce, teleconsultation UI, dashboards, PWA, Zustand state, React Hook Form/Zod-ready patterns, and premium Tailwind components.
- `backend/` — Node.js + Express API with JWT auth middleware, role-based routes, Razorpay payment order creation, uploads, realtime Socket.io rooms, security headers, rate limiting, and scalable controller/service boundaries.
- `admin/` — Admin dashboard workspace for CMS, analytics, vet approvals, order operations, support, and settings.
- `shared/` — Shared TypeScript constants, schemas, and route contracts.
- `prisma/` — PostgreSQL Prisma schema and seed data for users, pets, veterinarians, consultations, ecommerce, subscriptions, reviews, blogs, coupons, and support.
- `public/` — Static SEO and PWA assets.


## Architecture and API contracts

- See `docs/ARCHITECTURE.md` for runtime topology, application boundaries, security model, realtime consultation lifecycle, and AI extension points.
- See `docs/API.md` for the current REST contract across authentication, vet onboarding, consultations, commerce, payments, content, notifications, and analytics.

## Quick start

```bash
cp .env.example .env
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

## Deployment

### Vercel frontend

1. Create a Vercel project with root directory `frontend`.
2. Set environment variables from `.env.example`.
3. Build command: `npm run build --workspace frontend`.
4. Output is handled by Next.js.

### Railway/Supabase backend and database

1. Provision a PostgreSQL database in Supabase or Railway.
2. Deploy `backend` as a Railway service.
3. Add `DATABASE_URL`, `JWT_SECRET`, Razorpay, Cloudinary, Twilio, Resend, Agora, and Redis variables.
4. Run `npm run db:migrate` during release and `npm run db:seed` for demo data.

## Production notes

- Authentication supports JWT today and is structured to swap in NextAuth/Firebase Auth at the edge.
- Video rooms expose an Agora/WebRTC-ready contract and Socket.io realtime consultation events.
- Payments create Razorpay orders server-side and verify signatures before updating payment records.
- SEO includes OpenGraph metadata, product/blog/FAQ schema helpers, sitemap, robots, and clean URLs.
- Security includes Helmet, CORS allowlists, rate limiting, Zod validation, RBAC, audit logs, and encrypted-secret placeholders.
- Background jobs are isolated under `backend/src/jobs` for Inngest/BullMQ reminders, order webhooks, and notifications.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run db:generate
npm run db:migrate
npm run db:seed
```
