const nf = new Intl.NumberFormat('en-US')

export const usePlatformFormat = () => {
  const { formatMoney, formatMoneyCompact } = useCurrency()

  const num = (n: number): string => nf.format(n)

  /** EGP amount via the shared vue-i18n `EGP` number format, whole pounds. */
  const money = (n: number): string => formatMoney(n, { maximumFractionDigits: 0 })

  /** Compact EGP amount: EGP 1.2M. */
  const moneyCompact = (n: number): string => formatMoneyCompact(n)

  /** Compact plain number: 1.2M, 340K, 950 (no currency; for chart axes). */
  const compact = (n: number): string => {
    if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
    if (Math.abs(n) >= 1_000) return `${(n / 1_000).toFixed(1)}K`
    return nf.format(n)
  }

  const percent = (used: number, limit: number | null): number =>
    limit === null || limit === 0 ? 0 : Math.min(100, Math.round((used / limit) * 100))

  return { num, money, moneyCompact, compact, percent }
}
