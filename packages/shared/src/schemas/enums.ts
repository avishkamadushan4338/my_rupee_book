import { z } from "zod";

import {
	CATEGORY_TYPES,
	DIRECTIONS,
	TRANSACTION_TYPES,
	WALLET_TYPES,
} from "../constants/finance";

export const WalletTypeSchema = z.enum(WALLET_TYPES);
export const CategoryTypeSchema = z.enum(CATEGORY_TYPES);
export const TransactionTypeSchema = z.enum(TRANSACTION_TYPES);
export const DirectionSchema = z.enum(DIRECTIONS);
