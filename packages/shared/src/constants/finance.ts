// Finance constants shared by web and server. Values mirror the enums in
// packages/db/prisma/schema/finance.prisma; change both together.

/** Default reporting currency for new users (FR-SET, Section 5). */
export const DEFAULT_CURRENCY = "LKR";

/** Default user timezone, used for month and week boundaries. */
export const DEFAULT_TIMEZONE = "Asia/Colombo";

/** Decimal places stored in the database: NUMERIC(19,4). */
export const MONEY_STORAGE_SCALE = 4;

/** Decimal places shown in the UI and in API display values. */
export const MONEY_DISPLAY_SCALE = 2;

export const WALLET_TYPES = [
	"CASH",
	"BANK_ACCOUNT",
	"CREDIT_CARD",
	"DEBIT_CARD",
	"EWALLET",
	"OTHER",
] as const;

export const CATEGORY_TYPES = ["INCOME", "EXPENSE"] as const;

export const TRANSACTION_TYPES = [
	"INCOME",
	"EXPENSE",
	"TRANSFER",
	"REFUND",
	"DEBT_REPAYMENT",
	"SAVINGS_CONTRIBUTION",
] as const;

export const DIRECTIONS = ["IN", "OUT"] as const;
