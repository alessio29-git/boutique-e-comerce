# TalentBridge SaaS Marketplace MVP

> **Note:** This repo currently runs in a demo-first mode using an in-memory store for API flows (jobs/messages/contracts/etc.) so the app works end-to-end even without external auth/DB packages in constrained environments.


## 1. Product architecture

- **Frontend**: Next.js App Router + TypeScript + Tailwind + reusable UI components inspired by shadcn.
- **Backend**: Next.js route handlers under `app/api/*` with Prisma data access.
- **Auth**: Auth.js (NextAuth) credentials provider + Prisma adapter + role-based guards.
- **Payments**: Stripe payment intents + persisted payment records.
- **Roles**:
  - `COMPANY`: post jobs, review applicants, hire freelancers.
  - `FREELANCER`: create profile, apply to jobs, manage contracts.
  - `ADMIN`: moderation and analytics endpoints.
- **Infra**: Vercel for app hosting, Supabase/PostgreSQL for DB.

## 2. Database schema

The schema is defined in `prisma/schema.prisma` with models:
- `User`, `Company`, `Freelancer`
- `Job`, `Application`, `Contract`
- `Message`, `Review`, `Payment`
- Auth.js models: `Account`, `Session`, `VerificationToken`

Includes enums for roles, statuses, and payment state.

## 3. Folder structure

```txt
app/
  (marketing)/page.tsx
  (auth)/login/page.tsx
  (auth)/signup/page.tsx
  (dashboard)/dashboard/{company,freelancer,admin}/page.tsx
  browse/jobs/page.tsx
  browse/freelancers/page.tsx
  api/
    auth/[...nextauth]/route.ts
    jobs/route.ts
    applications/route.ts
    contracts/route.ts
    messages/route.ts
    payments/route.ts
    reviews/route.ts
    admin/users/route.ts
components/
  ui/
  forms/
  marketing/
  dashboard/
  layout/
lib/
  auth.ts
  prisma.ts
  role-guard.ts
  stripe.ts
  mock-data.ts
prisma/
  schema.prisma
  seed.ts
types/
utils/
hooks/
```

## 4. Backend code (API + middleware)

- **Auth endpoint**: `app/api/auth/[...nextauth]/route.ts`
- **CRUD examples**:
  - `GET/POST /api/jobs`
  - `GET/POST /api/applications`
  - `GET/POST /api/contracts`
  - `GET/POST /api/messages`
  - `GET/POST /api/reviews`
- **Payments**: `POST /api/payments` creates Stripe intent and `Payment` record.
- **Role protection**: `requireRole()` used by `GET /api/admin/users`.

## 5. Frontend code

- Public pages: home, how it works, browse jobs, browse freelancers, pricing, about.
- User pages: login/signup.
- Dashboards: company, freelancer, admin.
- Responsive hero, cards, forms, and messaging panel.

## 6. Example UI components

- Job card (`components/marketing/job-card.tsx`)
- Freelancer card (`components/marketing/freelancer-card.tsx`)
- Job post form (`components/forms/job-post-form.tsx`)
- Messaging interface (`components/dashboard/messaging-panel.tsx`)
- Shared UI (`components/ui/*`)

## 7. Environment variables

Create `.env`:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/talentbridge"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="replace_with_secure_secret"
STRIPE_SECRET_KEY="sk_test_xxx"
```

## Seed data

```bash
npx prisma db push
npx prisma db seed
```

Seed creates:
- One company user
- One freelancer user
- One job and one application

## Run locally

```bash
pnpm install
npx prisma generate
npx prisma db push
npx prisma db seed
pnpm dev
```

## Deploy to Vercel

1. Push repository to GitHub.
2. Import project in Vercel.
3. Add env vars (`DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `STRIPE_SECRET_KEY`).
4. Provision PostgreSQL (Supabase or Vercel Postgres).
5. Run migrations (`npx prisma migrate deploy`) during build/deploy pipeline.
