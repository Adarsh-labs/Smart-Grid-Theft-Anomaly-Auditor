// Alerts created by simple RULES on the simulated readings. No AI model yet.
import { meterReadings } from './mockReadings'
import { getMeterEvidence } from './mockHourlyReadings'

const DROP_LIMIT_PERCENT = 30 // demo threshold

function checkMeter({ meterId, poleId, kwh }) {
  const base = { meterId, poleId, status: 'New', detectedAt: 'Last 24 h' }

  if (kwh === null) {
    return { ...base, category: 'Missing reading', risk: 'Low' }
  }
  if (getMeterEvidence(meterId).dropPercent > DROP_LIMIT_PERCENT) {
    return { ...base, category: 'Sudden consumption drop', risk: 'High' }
  }
  return null // nothing unusual
}

export const mockAlerts = meterReadings
  .map(checkMeter)
  .filter(Boolean)
  .map((alert, index) => ({ id: `ALT-00${index + 1}`, ...alert }))
