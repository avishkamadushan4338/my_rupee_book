import type { Session } from "@my_rupee_book/auth";
import type { Database } from "@my_rupee_book/db";

export type Context = {
	session: Session | null;
	db: Database;
};
