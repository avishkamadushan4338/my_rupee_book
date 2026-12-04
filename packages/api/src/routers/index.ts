import type { RouterClient } from "@orpc/server";

import { protectedProcedure, publicProcedure } from "../index";
import { analyticsRouter } from "./analytics";
import { budgetsRouter } from "./budgets";
import { categoriesRouter } from "./categories";
import { goalsRouter } from "./goals";
import { insightsRouter } from "./insights";
import { reportsRouter } from "./reports";
import { settingsRouter } from "./settings";
import { transactionsRouter } from "./transactions";
import { walletsRouter } from "./wallets";

export const appRouter = {
	healthCheck: publicProcedure.handler(() => {
		return "OK";
	}),
	privateData: protectedProcedure.handler(({ context }) => {
		return {
			message: "This is private",
			user: context.session?.user,
		};
	}),
	settings: settingsRouter,
	wallets: walletsRouter,
	transactions: transactionsRouter,
	categories: categoriesRouter,
	budgets: budgetsRouter,
	goals: goalsRouter,
	analytics: analyticsRouter,
	insights: insightsRouter,
	reports: reportsRouter,
};
export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
