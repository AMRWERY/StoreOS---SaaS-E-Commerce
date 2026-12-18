import { BASE_CURRENCY } from '../utils/currencies'

/**
 * vue-i18n number formats. Money is EGP-only: use `n(1234.5, 'EGP')` / `$n(...)` in templates,
 * or the `useCurrency()` composable in scripts.
 *
 * `numberingSystem: 'latn'` keeps Western digits in Arabic (design rule: numbers render in the mono font).
 * Fraction digits are left to Intl (EGP → 2).
 */
const numberFormats = {
  [BASE_CURRENCY]: { style: 'currency', currency: BASE_CURRENCY, currencyDisplay: 'symbol', numberingSystem: 'latn' },
  decimal: { style: 'decimal', numberingSystem: 'latn' },
  percent: { style: 'percent', numberingSystem: 'latn' },
  compact: { style: 'decimal', notation: 'compact', numberingSystem: 'latn' },
} as const

export default defineI18nConfig(() => ({
  legacy: false,
  numberFormats: { en: numberFormats, ar: numberFormats },
}))
