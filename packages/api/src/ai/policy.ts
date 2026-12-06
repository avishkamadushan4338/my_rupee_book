import type { AiProvider } from "./providers/ai-provider";

/**
 * AI running-cost and privacy policy (docs/decisions.md, D-002).
 *
 * - Real user data may only go to a provider tier that does not train on submitted data.
 * - Free tiers are for synthetic data (seed, tests, local development) only.
 * - Per-user limits and a monthly budget ceiling keep running cost small.
 */
export const AI_POLICY = {
	dailyCallsPerUser: 20,
	monthlyCallsPerUser: 300,
	monthlyBudgetUsd: 10,
	/** Fraction of the monthly budget at which AI text falls back to templates. */
	budgetFallbackThreshold: 0.8,
} as const;

/** Where the context sent to the model came from. */
export type AiDataSource = "real" | "synthetic";

export class AiRealDataRefusedError extends Error {
	constructor(provider: AiProvider["name"]) {
		super(
			`AI provider "${provider}" may train on submitted data; real user data is refused (D-002).`,
		);
		this.name = "AiRealDataRefusedError";
	}
}

/** Throws when real user data would be sent to a provider that may train on it. */
export function assertMayReceive(
	provider: Pick<AiProvider, "name" | "mayTrainOnData">,
	source: AiDataSource,
): void {
	if (source === "real" && provider.mayTrainOnData) {
		throw new AiRealDataRefusedError(provider.name);
	}
}

/** True when this month's spend has reached the point where templates replace AI text. */
export function isOverBudget(spentUsdThisMonth: number): boolean {
	return (
		spentUsdThisMonth >=
		AI_POLICY.monthlyBudgetUsd * AI_POLICY.budgetFallbackThreshold
	);
}
