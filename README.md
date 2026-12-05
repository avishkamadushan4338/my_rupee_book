# my_rupee_book

AI-powered personal finance web app - track income and expenses across wallets, set budgets and savings goals, and get evidence-based AI insights on unnecessary spending.

Scaffolded with [Better-T-Stack](https://better-t-stack.dev/) and deployed to Cloudflare with [Alchemy](https://alchemy.run/getting-started/).

## Stack

- **Web:** Next.js, Tailwind CSS, shadcn/ui
- **Server:** Hono on Cloudflare Workers
- **API:** oRPC (end-to-end type safety, OpenAPI reference)
- **Auth:** Better Auth
- **Database:** PostgreSQL (Neon) with Prisma
- **Infrastructure:** Alchemy
- **Background jobs:** Cloudflare Queues + Cron Triggers
- **Tooling:** pnpm, Turborepo, Biome, Husky

Why each choice was made, plus the AI cost policy: [docs/decisions.md](docs/decisions.md).

## Project structure

```
my_rupee_book/
├── apps/
│   ├── web/                 # Next.js frontend (port 3001)
│   │   └── src/app/         # dashboard, transactions, wallets, categories,
│   │                        # budgets, goals, insights, analytics, settings, login
│   └── server/              # Hono API on Cloudflare Workers (port 3000)
├── packages/
│   ├── api/                 # oRPC routers + domain logic
│   │   └── src/
│   │       ├── routers/          # one router per feature area
│   │       ├── finance-engine/   # money maths and period boundaries
│   │       ├── insights/rules/   # rule-based detection
│   │       └── ai/               # provider layer and prompts
│   ├── auth/                # Better Auth configuration
│   ├── db/                  # Prisma schema (auth.prisma, finance.prisma) and client
│   ├── infra/               # alchemy.run.ts (Cloudflare deployment)
│   ├── ui/                  # shared shadcn/ui components and design tokens
│   └── config/              # shared TypeScript config
├── docs/
└── .github/workflows/ci.yml
```

## Getting started

Requirements: Node.js 24.11+ (needed by the Alchemy CLI), pnpm 10, a PostgreSQL database (for example a free [Neon](https://neon.tech) project).

```bash
pnpm install
```

Create `apps/server/.env` (never commit it):

```bash
BETTER_AUTH_SECRET=<at least 32 random characters>
BETTER_AUTH_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:3001
DATABASE_URL=<your Postgres connection string>
```

and `apps/web/.env`:

```bash
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

Then:

```bash
pnpm run db:generate   # generate the Prisma client
pnpm run db:push       # apply the schema to your database
pnpm run dev           # web on http://localhost:3001, API on http://localhost:3000
```

API reference: http://localhost:3000/api-reference

## Deployment (Alchemy + Cloudflare)

```bash
cd packages/infra && pnpm exec alchemy profile edit   # connect your Cloudflare account
pnpm run deploy                                       # from the repo root
```

After the first deploy, set `CORS_ORIGIN` in `apps/server/.env` to the deployed web URL and deploy again. `pnpm run destroy` removes everything.

## Scripts

| Command                                         | What it does               |
| ----------------------------------------------- | -------------------------- |
| `pnpm run dev`                                  | Start web and server       |
| `pnpm run build`                                | Build all apps             |
| `pnpm run check-types`                          | Type-check every package   |
| `pnpm run check`                                | Format and lint with Biome |
| `pnpm run db:push` / `db:migrate` / `db:studio` | Database tasks             |
| `pnpm run deploy` / `destroy`                   | Alchemy deployment         |
