// SIMULATED hourly data, built from the daily totals so both always match.
import { poles } from './mockNetwork'
import { meterReadings, poleIncomingKwh } from './mockReadings'

// Typical home usage shape: low at night, peaks in morning and evening.
const loadShape = [2, 2, 2, 2, 2, 3, 5, 6, 5, 4, 3, 3, 3, 3, 3, 3, 4, 5, 7, 8, 8, 6, 4, 3]

// Scripted demo scenario: MTR-1012 suddenly drops after 2 PM on pole P-A2.
const DROP_METER = 'MTR-1012'
const DROP_POLE = 'P-A2'
const DROP_HOUR = 14
const NORMAL_LOSS = 0.045

function splitIntoHours(totalKwh, shape) {
  const shapeTotal = shape.reduce((a, b) => a + b, 0)
  return shape.map((weight) => (totalKwh * weight) / shapeTotal)
}

function getPoleHours(poleId) {
  // Missing (null) meters are skipped, same as in the daily totals.
  const meters = meterReadings
    .filter((r) => r.poleId === poleId && r.kwh !== null)
    .map((r) => {
      const shape = r.meterId === DROP_METER
        ? loadShape.map((w, hour) => (hour >= DROP_HOUR ? w * 0.15 : w))
        : loadShape
      return splitIntoHours(r.kwh, shape)
    })

  const metered = loadShape.map((_, hour) => meters.reduce((t, m) => t + m[hour], 0))
  const meteredTotal = metered.reduce((a, b) => a + b, 0)
  const incomingTotal = poleIncomingKwh[poleId]

  const incoming = metered.map((value, hour) => {
    if (poleId !== DROP_POLE) return (incomingTotal * value) / meteredTotal
    const normalLoss = incomingTotal * NORMAL_LOSS
    const extra = incomingTotal - meteredTotal - normalLoss
    const extraThisHour = hour >= DROP_HOUR ? extra / (24 - DROP_HOUR) : 0
    return value + (normalLoss * value) / meteredTotal + extraThisHour
  })

  return { incoming, metered }
}

// One row per hour, for one pole or for 'ALL' poles.
export function getHourlySeries(poleId = 'ALL') {
  const ids = poleId === 'ALL' ? poles.map((p) => p.id) : [poleId]
  const parts = ids.map(getPoleHours)
  return loadShape.map((_, hour) => ({
    time: `${String(hour).padStart(2, '0')}:00`,
    incoming: Number(parts.reduce((t, p) => t + p.incoming[hour], 0).toFixed(2)),
    metered: Number(parts.reduce((t, p) => t + p.metered[hour], 0).toFixed(2)),
  }))
}

// Hourly usage of ONE meter, compared with what its morning usage suggests.
// Returns null when the meter sent no reading.
export function getMeterEvidence(meterId) {
  const reading = meterReadings.find((r) => r.meterId === meterId)
  if (!reading || reading.kwh === null) return null

  const shape = meterId === DROP_METER
    ? loadShape.map((w, hour) => (hour >= DROP_HOUR ? w * 0.15 : w))
    : loadShape
  const actual = splitIntoHours(reading.kwh, shape)

  const sum = (list) => list.reduce((a, b) => a + b, 0)
  const scale = sum(actual.slice(0, DROP_HOUR)) / sum(loadShape.slice(0, DROP_HOUR))
  const expected = loadShape.map((w) => w * scale)
  const dropPercent = (1 - sum(actual.slice(DROP_HOUR)) / sum(expected.slice(DROP_HOUR))) * 100

  return {
    dropPercent: Math.round(dropPercent),
    series: actual.map((value, hour) => ({
      time: `${String(hour).padStart(2, '0')}:00`,
      actual: Number(value.toFixed(2)),
      expected: Number(expected[hour].toFixed(2)),
    })),
  }
}
