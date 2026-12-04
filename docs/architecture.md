# Architecture

Modular monolith: a Next.js web app and one NestJS API, served from the same origin by Nginx
(`/` → web, `/api/v1` → api). PostgreSQL + Prisma for data, Redis + BullMQ for background jobs.

Key rules:
- All figures come from the `finance-engine` module; the AI only explains them.
- Every query is scoped to the session user.
- Money is `NUMERIC(19,4)` in the database and decimal strings in JSON.

Full detail: *Project Documentation & Developer Guide*, Sections 6–12.
