import { z } from "zod";

import { MONEY_STORAGE_SCALE } from "../constants/finance";

/**
 * Money travels as a decimal string (e.g. "2500.00"), never as a JS number (Section 5).
 * Always positive: direction (IN/OUT) carries the sign. Up to 15 integer digits and
 * MONEY_STORAGE_SCALE decimal places, matching NUMERIC(19,4).
 */
export const MoneyStringSchema = z
	.string()
	.regex(
		new RegExp(`^\\d{1,15}(\\.\\d{1,${MONEY_STORAGE_SCALE}})?$`),
		`must be a positive decimal with up to ${MONEY_STORAGE_SCALE} places`,
	);

/** ISO 4217 currency code, normalised to upper case (e.g. "lkr" -> "LKR"). */
export const CurrencyCodeSchema = z
	.string()
	.length(3)
	.regex(/^[A-Za-z]{3}$/, "must be a 3-letter ISO 4217 code")
	.toUpperCase();
