export function formatKwh(value) {
  if (value === null || value === undefined) return 'N/A'
  return value.toLocaleString('en-IN', { maximumFractionDigits: 1 })
}

export function formatPercent(value) {
  if (value === null || value === undefined) return 'N/A'
  return `${value.toFixed(1)}%`
}
