import { neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";

import { PrismaClient } from "../prisma/generated/client";
import type { DatabaseConfig } from "./config";

neonConfig.poolQueryViaFetch = true;

export function createPrismaClient(env: DatabaseConfig) {
	return new PrismaClient({
		adapter: new PrismaNeon({
			connectionString: env.DATABASE_URL,
		}),
	});
}

export type Database = ReturnType<typeof createPrismaClient>;
