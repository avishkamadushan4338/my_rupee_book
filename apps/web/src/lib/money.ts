import {
	type CurrencyCode,
	DEFAULT_CURRENCY,
	MONEY_DISPLAY_SCALE,
	MoneyStringSchema,
} from "@my_rupee_book/shared";

/**
 * Formats an API money string for display, e.g. "2500.5" -> "LKR 2,500.50".
 * The string goes to Intl.NumberFormat as-is, so it never passes through a JS float.
 * Returns null when the value is not a valid money string.
 */
export function formatMoney(
	amount: string,
	currency: CurrencyCode = DEFAULT_CURRENCY,
	locale = "en-LK",
): string | null {
	const parsed = MoneyStringSchema.safeParse(amount);
	if (!parsed.success) {
		return null;
	}
	return new Intl.NumberFormat(locale, {
		style: "currency",
		currency,
		minimumFractionDigits: MONEY_DISPLAY_SCALE,
		maximumFractionDigits: MONEY_DISPLAY_SCALE,
	}).format(parsed.data as `${number}`);
}
