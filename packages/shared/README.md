# @my_rupee_book/shared

Types, Zod schemas and constants used by both `apps/web` and `apps/server` (via `packages/api`).

```
Folder           Contents
---------------  ---------------------------------------------------
src/constants/   Fixed values (default currency, enum value lists)
src/schemas/     Zod schemas (MoneyStringSchema, CurrencyCodeSchema, enums)
src/types/       TypeScript types inferred from the schemas
```

Import from the package root: `import { MoneyStringSchema, type MoneyString } from "@my_rupee_book/shared";`

Keep this package free of Node-, browser- or database-specific code so both sides can use it.
The enum lists mirror `packages/db/prisma/schema/finance.prisma`; update both together.
