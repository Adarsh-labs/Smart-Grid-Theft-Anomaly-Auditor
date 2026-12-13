// Pure maths helpers. No React in here, so they are easy to test and explain.

// Add up readings. A null reading (missing) is skipped, NOT counted as zero.
export function sumKnownReadings(readings) {
  return readings.reduce((total, r) => (r.kwh === null ? total : total + r.kwh), 0)
}

// Energy Difference = Incoming - Metered
// Percentage        = Difference / Incoming x 100
// If incoming is 0 or unknown, percentage is null (shown as "N/A") — never divide by zero.
export function calculateDiscrepancy(incomingKwh, meteredKwh) {
  if (incomingKwh === null || incomingKwh === undefined) {
    return { differenceKwh: null, percentage: null }
  }
  const differenceKwh = incomingKwh - meteredKwh
  const percentage = incomingKwh > 0 ? (differenceKwh / incomingKwh) * 100 : null
  return { differenceKwh, percentage }
}

// Share of meters that actually reported a value, in percent.
export function calculateCompleteness(readings) {
  if (readings.length === 0) return null
  const reported = readings.filter((r) => r.kwh !== null).length
  return (reported / readings.length) * 100
}
