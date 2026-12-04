# Architecture

Scaffolded with [Better-T-Stack](https://better-t-stack.dev/) and deployed with
[Alchemy](https://alchemy.run/getting-started/) to Cloudflare.

| Layer          | Choice                                                                         |
| -------------- | ------------------------------------------------------------------------------ |
| Web            | Next.js (OpenNext on Cloudflare Workers), Tailwind, shadcn/ui (`packages/ui`)  |
| Server         | Hono on Cloudflare Workers (`apps/server`)                                     |
| API            | oRPC, end-to-end typed, OpenAPI reference at `/api-reference` (`packages/api`) |
| Auth           | Better Auth (`packages/auth`)                                                  |
| Database       | PostgreSQL on Neon, Prisma ORM (`packages/db`)                                 |
| Infrastructure | Alchemy (`packages/infra/alchemy.run.ts`)                                      |
| Tooling        | pnpm workspaces, Turborepo, Biome, Husky                                       |

Rules carried over from the Project Documentation & Developer Guide:

- All figures come from `packages/api/src/finance-engine`; the AI only explains them.
- Every procedure that touches financial data is a `protectedProcedure`, and the user ID
  always comes from the session.
- Money is `NUMERIC(19,4)` in the database and a decimal string in the API.
