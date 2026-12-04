export type PeriodType = 'WEEK' | 'MONTH' | 'YEAR';

export interface Period {
  start: Date; // inclusive, UTC instant of local 00:00
  end: Date; // exclusive
  label: string;
}

/**
 * Single source of period boundaries (Section 8.1).
 * Uses the user's timezone (default Asia/Colombo) and budget start day (default 1).
 * Every report, budget and AI context must call this.
 */
export function getPeriod(
  _settings: { timezone: string; budgetStartDay: number },
  _date: Date,
  _type: PeriodType,
): Period {
  throw new Error('Not implemented');
}
