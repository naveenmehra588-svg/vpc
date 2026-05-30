# VetPetCare REST API contract

Base path: `/api`

## Authentication

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/auth/login` | Upsert a provider/email user and issue a JWT. |
| `POST` | `/auth/forgot-password` | Queue password reset communication. |
| `POST` | `/auth/verify-email` | Queue email verification communication. |

## Vet onboarding and operations

| Method | Path | Role | Purpose |
| --- | --- | --- | --- |
| `GET` | `/vets` | Public | List approved veterinarians. |
| `POST` | `/vets/onboarding` | Auth | Submit license, KYC, specialties, and bio. |
| `PATCH` | `/vets/:id/approval` | Admin | Approve/reject/pending vet verification. |

## Consultation and appointment flow

| Method | Path | Role | Purpose |
| --- | --- | --- | --- |
| `GET` | `/appointments` | Auth | List caller-scoped appointments. |
| `POST` | `/appointments` | Customer | Create chat/audio/video/emergency appointment. |
| `PATCH` | `/appointments/:id/accept` | Vet/Admin | Confirm an appointment. |
| `PATCH` | `/appointments/:id/reject` | Vet/Admin | Reject an appointment. |
| `POST` | `/video-sessions/:consultationId/token` | Auth | Return Agora/WebRTC room token contract. |
| `POST` | `/prescriptions` | Vet/Admin | Save diagnosis and medicine plan. |
| `GET` | `/prescriptions/:id/download` | Auth | Download prescription PDF URL. |

## Commerce and pharmacy

| Method | Path | Role | Purpose |
| --- | --- | --- | --- |
| `GET` | `/products` | Public | Search/filter product catalog. |
| `GET` | `/products/:slug` | Public | Product detail with reviews/category. |
| `GET` | `/orders` | Customer | List caller orders. |
| `POST` | `/orders/checkout` | Customer | Create pending order from cart. |
| `POST` | `/payments/razorpay-order` | Customer | Create Razorpay order server-side. |
| `POST` | `/payments/verify` | Customer | Verify Razorpay payment signature. |
| `POST` | `/reviews` | Customer | Review product or veterinarian. |

## Content, notification, and analytics

| Method | Path | Role | Purpose |
| --- | --- | --- | --- |
| `GET` | `/blogs` | Public | List published CMS articles. |
| `GET` | `/blogs/:slug` | Public | Fetch SEO-friendly article. |
| `GET` | `/notifications` | Auth | List in-app notifications. |
| `POST` | `/notifications/push/subscribe` | Auth | Store web push subscription. |
| `GET` | `/analytics/admin` | Admin | Platform revenue/order/consult metrics. |
| `GET` | `/analytics/vet` | Vet/Admin | Vet earnings/session/rating metrics. |
