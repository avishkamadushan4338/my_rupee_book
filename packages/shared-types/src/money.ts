import { z } from 'zod';

/** Money travels as a decimal string (e.g. "2500.00"), never as a JS number. */
export const MoneyString = z
  .string()
  .regex(/^\d{1,15}(\.\d{1,4})?$/, 'must be a positive decimal with up to 4 places');

export const CurrencyCode = z.string().length(3).toUpperCase();
