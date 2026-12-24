import { useState } from 'react'
import ThreatAlerts from '../components/dashboard/ThreatAlerts'

function Alerts({ alerts, onUpdate }) {
  const [filters, setFilters] = useState({ risk: 'All', category: 'All', status: 'All' })

  // Keep an alert only if it matches every chosen filter.
  const shown = alerts.filter((alert) =>
    Object.entries(filters).every(([key, value]) => value === 'All' || alert[key] === value))

  return (
    <>
      <div className="topbar-right">
        {Object.keys(filters).map((key) => (
          <label className="pole-select" key={key}>
            <span>{key}</span>
            <select value={filters[key]} onChange={(e) => setFilters({ ...filters, [key]: e.target.value })}>
              <option>All</option>
              {/* Options come from the alerts themselves, without repeats */}
              {[...new Set(alerts.map((a) => a[key]))].map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
        ))}
        <button className="close-button" onClick={() => setFilters({ risk: 'All', category: 'All', status: 'All' })}>
          Clear filters
        </button>
      </div>

      <ThreatAlerts alerts={shown} onUpdate={onUpdate} />
    </>
  )
}

export default Alerts
