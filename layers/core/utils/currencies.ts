/**
 * StoreOS is EGP-only: every amount in every app is Egyptian pounds.
 * Format money through `useCurrency()` (vue-i18n `n(value, 'EGP')`) — never hardcode a currency symbol or code.
 */
export const BASE_CURRENCY = 'EGP' as const

export type CurrencyCode = typeof BASE_CURRENCY
