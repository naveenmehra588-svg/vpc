# VetPetCare production architecture

VetPetCare is structured as a modular SaaS platform with independently deployable customer, admin, API, shared-contract, and database layers.

## Runtime topology

```mermaid
flowchart LR
  Customer[Next.js Customer App] --> API[Express API]
  Admin[Next.js Admin Console] --> API
  API --> Postgres[(PostgreSQL / Prisma)]
  API --> Redis[(Redis / BullMQ)]
  API --> Razorpay[Razorpay]
  API --> Cloudinary[Cloudinary]
  API --> Agora[Agora/WebRTC]
  API --> Notify[Resend + Twilio/WhatsApp]
  Customer <-->|Socket.io| API
  Vet[Vet Dashboard] <-->|Socket.io| API
```

## Application boundaries

- `frontend/` owns pet parent acquisition, commerce, consultation booking, health records, PWA, SEO pages, and authenticated customer UX.
- `backend/` owns trusted operations: authentication/session issuance, RBAC, payment creation and verification, prescription writes, product/order state, upload signing, analytics, audit logs, and realtime consultation fanout.
- `admin/` owns internal operations: vet verification, user management, inventory, order/refund workflows, CMS, coupons, settings, and platform observability.
- `shared/` owns route contracts and validation schemas used by clients and the API.
- `prisma/` owns database modeling, migrations, and seed data.

## Security model

1. All mutating API requests require a JWT bearer token or an authenticated provider session.
2. Role checks are enforced with `requireRole` for vet/admin/support operations.
3. Payments are created server-side and verified with Razorpay HMAC signatures before status changes.
4. File uploads are validated on the API and should be finalized via Cloudinary signed uploads in production.
5. Sensitive configuration is injected through deployment environment variables only.
6. Audit logs are modeled for every privileged admin and support action.

## Realtime consultation lifecycle

1. Pet parent books `Appointment` with symptoms, preferred mode, and pet profile.
2. Vet accepts, which transitions appointment to `CONFIRMED` and provisions a `Consultation` room.
3. Client requests an Agora/WebRTC token through `/api/video-sessions/:consultationId/token`.
4. Socket.io room events synchronize presence, chat, file notices, and WebRTC signaling fallback.
5. Vet saves notes and prescription, then the system queues follow-up and medicine reminders.

## AI-ready extension points

- `frontend/app/dashboard/page.tsx` includes a symptom-checker placeholder card.
- `MedicalRecord`, `Pet`, `Appointment`, and `Consultation` models provide structured context for future triage.
- `backend/src/jobs` can queue asynchronous AI summarization, reminder generation, and chatbot escalation.
