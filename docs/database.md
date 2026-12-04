# Database

Schema: `apps/api/prisma/schema.prisma`. Every change is a Prisma migration committed to Git.
Constraints Prisma cannot express (amount > 0, transfer/refund links) are added by hand to the
migration SQL — see Developer Guide, Section 19.2.
