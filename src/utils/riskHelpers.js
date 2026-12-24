// DEMO thresholds only. Real limits must come from the utility's technical-loss data.
export const WARNING_PERCENT = 8
export const CRITICAL_PERCENT = 12

// Turns a discrepancy % into a colour status used by badges and cards.
export function getDiscrepancyStatus(percentage, completeness) {
  if (percentage === null) return 'unknown'
  // Missing meters make the gap look bigger than it is, so we do not judge it yet.
  if (completeness < 100) return 'unknown'
  if (percentage >= CRITICAL_PERCENT) return 'critical'
  if (percentage >= WARNING_PERCENT) return 'warning'
  return 'normal'
}

// Closed cases are not counted as open alerts.
export function isOpen(alert) {
  return alert.status !== 'Resolved' && alert.status !== 'False Positive'
}
