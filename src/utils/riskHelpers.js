// DEMO thresholds only. Real limits must come from the utility's technical-loss data.
export const WARNING_PERCENT = 8
export const CRITICAL_PERCENT = 12

// Turns a discrepancy % into a colour status used by badges and cards.
export function getDiscrepancyStatus(percentage) {
  if (percentage === null) return 'unknown'
  if (percentage >= CRITICAL_PERCENT) return 'critical'
  if (percentage >= WARNING_PERCENT) return 'warning'
  return 'normal'
}
