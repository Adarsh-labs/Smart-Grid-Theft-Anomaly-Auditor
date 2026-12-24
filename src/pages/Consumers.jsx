import { useState } from 'react'
import { consumers } from '../data/mockNetwork'
import { meterReadings } from '../data/mockReadings'
import { isOpen } from '../utils/riskHelpers'
import { formatKwh } from '../utils/formatters'
import StatusBadge from '../components/common/StatusBadge'
import EmptyState from '../components/common/EmptyState'

function getStatus(kwh, hasAlert) {
  if (kwh === null) return ['unknown', 'No reading']
  if (hasAlert) return ['critical', 'Open alert']
  return ['normal', 'Reporting']
}

function Consumers({ alerts }) {
  const [search, setSearch] = useState('')

  // Search works on consumer ID, meter ID and pole ID.
  const text = search.trim().toLowerCase()
  const shown = consumers.filter((c) =>
    `${c.id} ${c.meterId} ${c.poleId}`.toLowerCase().includes(text))

  return (
    <>
      <div className="notice">Simulated consumers. Readings are for the last 24 hours.</div>

      <label className="pole-select">
        <span>Search</span>
        <input className="search-input" value={search} placeholder="MTR-1012 or P-A2"
          onChange={(e) => setSearch(e.target.value)} />
        <span>{shown.length} of {consumers.length}</span>
      </label>

      <div className="panel table-wrap">
        {shown.length === 0 ? (
          <EmptyState message="No consumer matches this search." />
        ) : (
          <table className="report-table">
            <thead><tr><th>Consumer</th><th>Meter</th><th>Pole</th><th>Type</th><th>Reading (kWh)</th><th>Status</th></tr></thead>
            <tbody>
              {shown.map((c) => {
                const kwh = meterReadings.find((r) => r.meterId === c.meterId).kwh
                const hasAlert = alerts.some((a) => a.meterId === c.meterId && isOpen(a))
                const [tone, label] = getStatus(kwh, hasAlert)
                return (
                  <tr key={c.id}>
                    <td>{c.id}</td><td>{c.meterId}</td><td>{c.poleId}</td><td>{c.type}</td>
                    <td>{formatKwh(kwh)}</td>
                    <td><StatusBadge tone={tone}>{label}</StatusBadge></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}

export default Consumers
