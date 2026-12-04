import { createAuth as createConfiguredAuth } from "@my_rupee_book/auth";
import { createPrismaClient, type Database } from "@my_rupee_book/db";

import { ENV } from "./env.server";

export function getDb(): Database {
	return createPrismaClient(ENV);
}
export async function createAuth(database?: Database) {
	return createConfiguredAuth(ENV, database ?? (await getDb()));
}
