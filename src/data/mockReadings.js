// ============================================================
// mockReadings.js  —  SIMULATED energy readings (demo data)
// All values are in kWh and cover the SAME interval (see readingInterval).
// ============================================================

import { consumers } from './mockNetwork'

export const readingInterval = {
  label: 'Last 24 hours (simulated)',
  hours: 24,
}

// Meters whose reading did not arrive (communication failure).
// null means "unknown" — we never treat it as zero consumption.
const metersWithMissingReading = ['MTR-1019', 'MTR-1038']

// Downstream readings: one value per smart meter.
export const meterReadings = consumers.map((consumer, index) => {
  const isMissing = metersWithMissingReading.includes(consumer.meterId)
  const base = consumer.type === 'Commercial' ? 28 : 7
  // small repeatable variation (no randomness, so numbers never change on reload)
  const variation = ((index * 37) % 90) / 10
  return {
    meterId: consumer.meterId,
    poleId: consumer.poleId,
    kwh: isMissing ? null : Math.round((base + variation) * 10) / 10,
  }
})

// Upstream readings: energy measured entering each pole (simulated sensor).
export const poleIncomingKwh = {
  'P-A1': 92.0,
  'P-A2': 128.1,
  'P-A3': 100.8,
  'P-B1': 125.8,
  'P-B2': 102.4,
  'P-B3': 101.7,
}
