export interface Finding {
	id: string;
	/** e.g. CATEGORY_SPIKE, BUDGET_OVERRUN */
	type: string;
	/** Decimal strings only */
	evidence: Record<string, string>;
	proposedTarget?: string;
	potentialSaving?: string;
}

/** Rules find issues and produce the numbers; the AI only explains them (Section 10.1). */
export interface InsightRule {
	readonly type: string;
	evaluate(
		userId: string,
		periodStart: Date,
		periodEnd: Date,
	): Promise<Finding[]>;
	templateExplanation(finding: Finding): string;
}
