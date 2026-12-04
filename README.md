# my_rupee_book

AI-powered personal finance web app - track income and expenses across wallets, set budgets and savings goals, and get evidence-based AI insights on unnecessary spending. Built with Next.js, NestJS, PostgreSQL and Prisma.

## Project structure

```
my_rupee_book/
├── apps/
│   ├── web/                    # Next.js frontend (App Router, Tailwind)
│   │   └── src/
│   │       ├── app/(auth)/     # login, register, reset-password
│   │       ├── app/(app)/      # dashboard, transactions, wallets, categories,
│   │       │                   # budgets, goals, insights, analytics, settings
│   │       ├── components/     # ui, layout, charts
│   │       ├── features/       # one folder per feature: components, hooks, api.ts
│   │       ├── hooks/  lib/  types/
│   └── api/                    # NestJS backend (modular monolith)
│       ├── prisma/             # schema.prisma, migrations/, seed.ts
│       ├── prisma.config.ts
│       └── src/
│           ├── common/         # Prisma service, guards, filters, @CurrentUser()
│           ├── config/         # env validation (Zod)
│           ├── auth/ users/ wallets/ transactions/ categories/
│           ├── budgets/ goals/ finance-engine/ analytics/ insights/
│           ├── ai/ recurring/ notifications/ reports/ health/
├── packages/
│   ├── shared-types/           # shared enums, money schema, API envelope
│   └── config/                 # tsconfig base, eslint
├── infrastructure/
│   ├── docker/                 # api & web Dockerfiles
│   ├── nginx/                  # reverse proxy (/ → web, /api/v1 → api)
│   └── scripts/backup.sh
├── docs/                       # architecture, api, database
├── .github/workflows/ci.yml
├── docker-compose.yml          # dev: PostgreSQL + Redis
└── docker-compose.prod.yml
```

## Getting started

Requirements: Node.js 20+, pnpm 9, Docker.

```bash
docker compose up -d                       # PostgreSQL + Redis
pnpm install
cp apps/api/.env.example apps/api/.env     # then fill in values
pnpm --filter api exec prisma generate
pnpm --filter api exec prisma migrate dev --name init
pnpm --filter api start:dev                # http://localhost:4000/api/v1
pnpm --filter web dev                      # http://localhost:3000
```

In development, Next.js proxies `/api/v1/*` to the API so the browser sees a single origin, the same as production behind Nginx.
