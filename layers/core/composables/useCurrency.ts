import { BASE_CURRENCY } from '../utils/currencies'

/**
 * EGP money formatting built on vue-i18n `n()` (https://vue-i18n.intlify.dev/guide/essentials/number.html).
 * The named `EGP` number format lives in `i18n/i18n.config.ts`; per-call `options` override it.
 */
export const useCurrency = () => {
  const { n } = useI18n()

  /** 1234.5 → "EGP 1,234.50" (en) / "1,234.50 ج.م.‏" (ar). Pass `{ maximumFractionDigits: 0 }` for whole pounds. */
  const formatMoney = (amount: number, options: Intl.NumberFormatOptions = {}) =>
    n(amount, { key: BASE_CURRENCY, ...options })

  /** Compact money: EGP 1.2M — for stat cards and dense tables. */
  const formatMoneyCompact = (amount: number) =>
    formatMoney(amount, { notation: 'compact', maximumFractionDigits: 1 })

  return { formatMoney, formatMoneyCompact, currency: BASE_CURRENCY }
}
