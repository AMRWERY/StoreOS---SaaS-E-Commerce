/** Shared formatters for the operations screens (everything is EGP). */
export const useOpsFormat = () => {
  const { formatMoney } = useCurrency()
  const money = (n: number) => formatMoney(n, { minimumFractionDigits: 0, maximumFractionDigits: 2 })
  return { money }
}
