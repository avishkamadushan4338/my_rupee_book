export const TransactionType = {
  INCOME: 'INCOME',
  EXPENSE: 'EXPENSE',
  TRANSFER: 'TRANSFER',
  REFUND: 'REFUND',
  DEBT_REPAYMENT: 'DEBT_REPAYMENT',
  SAVINGS_CONTRIBUTION: 'SAVINGS_CONTRIBUTION',
} as const;
export type TransactionType = (typeof TransactionType)[keyof typeof TransactionType];

export const Direction = { IN: 'IN', OUT: 'OUT' } as const;
export type Direction = (typeof Direction)[keyof typeof Direction];

export const WalletType = {
  CASH: 'CASH',
  BANK_ACCOUNT: 'BANK_ACCOUNT',
  CREDIT_CARD: 'CREDIT_CARD',
  DEBIT_CARD: 'DEBIT_CARD',
  EWALLET: 'EWALLET',
  OTHER: 'OTHER',
} as const;
export type WalletType = (typeof WalletType)[keyof typeof WalletType];
