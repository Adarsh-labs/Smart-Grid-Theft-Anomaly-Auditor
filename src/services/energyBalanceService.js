// Combines network data + readings into energy-balance results.
// Later this file can call a real backend instead of the mock data.
import { poles, consumers } from '../data/mockNetwork'
import { meterReadings, poleIncomingKwh, readingInterval } from '../data/mockReadings'
import { sumKnownReadings, calculateDiscrepancy, calculateCompleteness } from '../utils/calculations'

// Energy balance for ONE pole.
export function getPoleEnergyBalance(poleId) {
  const readings = meterReadings.filter((r) => r.poleId === poleId)
  const incomingKwh = poleIncomingKwh[poleId] ?? null
  const meteredKwh = sumKnownReadings(readings)
  const { differenceKwh, percentage } = calculateDiscrepancy(incomingKwh, meteredKwh)
  return {
    poleId,
    consumerCount: consumers.filter((c) => c.poleId === poleId).length,
    incomingKwh,
    meteredKwh,
    differenceKwh,
    percentage,
    completeness: calculateCompleteness(readings),
    missingMeters: readings.filter((r) => r.kwh === null).length,
    averageLoadKw: incomingKwh === null ? null : incomingKwh / readingInterval.hours,
  }
}

// Energy balance for a list of poles (or ALL poles when poleId is 'ALL').
export function getEnergyBalance(poleId = 'ALL') {
  const ids = poleId === 'ALL' ? poles.map((p) => p.id) : [poleId]
  const parts = ids.map(getPoleEnergyBalance)
  const incomingKwh = parts.reduce((t, p) => t + p.incomingKwh, 0)
  const meteredKwh = parts.reduce((t, p) => t + p.meteredKwh, 0)
  const { differenceKwh, percentage } = calculateDiscrepancy(incomingKwh, meteredKwh)
  const readings = meterReadings.filter((r) => ids.includes(r.poleId))
  return {
    consumerCount: parts.reduce((t, p) => t + p.consumerCount, 0),
    incomingKwh,
    meteredKwh,
    differenceKwh,
    percentage,
    completeness: calculateCompleteness(readings),
    missingMeters: parts.reduce((t, p) => t + p.missingMeters, 0),
    averageLoadKw: incomingKwh / readingInterval.hours,
    interval: readingInterval.label,
  }
}
