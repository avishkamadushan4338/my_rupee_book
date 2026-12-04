/** Money is formatted only in the UI; amounts arrive as decimal strings. */
export function formatMoney(amount: string, currency = 'LKR', locale = 'en-LK') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(Number(amount));
}
