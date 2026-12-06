import type { z } from "zod";

import type {
	CategoryTypeSchema,
	CurrencyCodeSchema,
	DirectionSchema,
	MoneyStringSchema,
	TransactionTypeSchema,
	WalletTypeSchema,
} from "../schemas";

export type MoneyString = z.infer<typeof MoneyStringSchema>;
export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>;
export type WalletType = z.infer<typeof WalletTypeSchema>;
export type CategoryType = z.infer<typeof CategoryTypeSchema>;
export type TransactionType = z.infer<typeof TransactionTypeSchema>;
export type Direction = z.infer<typeof DirectionSchema>;
