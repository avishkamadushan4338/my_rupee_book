# Decision record

Decisions that every other ticket depends on. Recorded under Jira **KAN-19 (MRB-PM-01)** on 5 December 2026.
The Project Documentation & Developer Guide v1.0 assumed NestJS + Docker on a VPS; this record replaces
those choices. When a decision changes, add a new entry below instead of editing an old one.

## D-001 Stack (Better-T-Stack + Alchemy)

Status: **Accepted** · 2026-12-05 · Owner: Avishka Madushan

| Layer          | Decision                                 | Reason                                                                                     |
| -------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------ |
| Frontend       | Next.js (OpenNext on Cloudflare Workers) | Already scaffolded and building in CI; the team knows it; matches the original plan        |
| Server         | Hono on Cloudflare Workers               | Small, fast and native to Workers; deploys with Alchemy                                    |
| API layer      | oRPC                                     | End-to-end types like tRPC, plus the OpenAPI reference the project doc requires            |
| ORM            | Prisma                                   | Already scaffolded; schema and migrations in Git; supports NUMERIC and driver adapters     |
| Database       | PostgreSQL on Neon                       | NUMERIC(19,4) money, CHECK constraints, real transactions and optional RLS; D1 lacks these |
| Auth           | Better Auth                              | Server-side sessions in HttpOnly cookies, as section 12 of the project doc requires        |
| Jobs           | Cloudflare Queues + Cron Triggers        | Workers can't run Redis/BullMQ; Queues covers debounced AI analysis, Cron covers schedules |
| Deployment     | Alchemy to Cloudflare (`packages/infra`) | One TypeScript file provisions the web and server Workers; replaces Docker + Nginx + VPS   |
| Tooling        | pnpm, Turborepo, Biome, Husky            | Scaffolded defaults; one lint/format tool; checks run before each commit                   |
| AI (real data) | Paid non-training tier only (see D-002)  | Keeps users' financial data out of model training                                          |

### What changes from project doc v1.0

- **NestJS modules → oRPC routers** in `packages/api/src/routers`. Domain folders (`finance-engine`,
  `insights`, `ai`) keep the same responsibilities.
- **Redis + BullMQ → Cloudflare Queues** (debounced analysis, exports, email) and **Cron Triggers**
  (recurring transactions, budget checks).
- **Docker Compose + Nginx + Let's Encrypt → Alchemy + Cloudflare Workers.** Cloudflare handles HTTPS.
- **Same-origin API:** web and server run as separate Workers, so the session cookie must work across them.
  Handled in the auth ticket (custom domain with `/api` route, or Better Auth cross-subdomain cookies).
- **Backups:** Neon point-in-time restore replaces the `pg_dump` cron job. A monthly restore test still applies.
- **Testing:** Vitest replaces Jest (decided when the first test is written, MRB-SETUP).

## D-002 AI running cost after launch

Status: **Accepted** · 2026-12-05 · Closes open decision 15.1 of the project doc

**A small monthly AI budget is acceptable.**

1. **Real user data may go only to a paid tier whose terms say submitted data is not used for training**
   (for example the Gemini API paid tier or the OpenAI API). Confirm the provider's current terms before
   switching it on and record the tier in config.
2. **Free tiers (Gemini free, Groq free, OpenRouter `:free`, Workers AI free allocation) get synthetic data
   only:** seed data, tests, local development.
3. The code enforces this: a provider with `mayTrainOnData = true` refuses any request built from real user
   data (`packages/api/src/ai/policy.ts`).
4. Cost caps: a per-user daily and monthly call limit (starting at 20 per day and 300 per month), every call
   logged in `ai_usage`, results cached by a hash of the context, and debounced analysis.
5. Monthly budget ceiling: **USD 10**, a starting value to review once real usage is known. At 80% of the ceiling, AI explanations switch to template text until the
   next month. Rule-based insights keep working.
6. Users can turn AI off in Settings at any time.

## D-003 Project management

Status: **Accepted** · 2026-12-05

- Jira (free plan), project **KAN** at thepremiumict.atlassian.net. Ticket IDs follow `MRB-<FEATURE>-<nn>`.
- **Two-week sprints.** Sprint 1 holds the week-1 work (MRB-SETUP, MRB-AUTH).
- Board columns: **To Do → In Progress → Review/Test → Done**.
- **Weekly review every Sunday, about 30 minutes:** move finished tickets, check that CI is green, update this
  file if a decision changed, and plan the coming week.
