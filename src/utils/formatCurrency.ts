const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function formatCurrency (value: number | null, fallback = 'Not available'): string {
  return value === null ? fallback : currencyFormatter.format(value)
}
