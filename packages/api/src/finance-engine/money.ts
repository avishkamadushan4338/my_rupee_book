import { MONEY_DISPLAY_SCALE } from "@my_rupee_book/shared";
import Decimal from "decimal.js";

// Wire-format schemas live in @my_rupee_book/shared so web and server validate money the same way.
export { CurrencyCodeSchema, MoneyStringSchema } from "@my_rupee_book/shared";

export const money = (value: string | number | Decimal) => new Decimal(value);

export const toMoneyString = (value: Decimal, places = MONEY_DISPLAY_SCALE) =>
	value.toFixed(places);
