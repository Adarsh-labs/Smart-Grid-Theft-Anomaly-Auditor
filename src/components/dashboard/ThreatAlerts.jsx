import { useState } from 'react'
import AlertDetails from '../alerts/AlertDetails'
import StatusBadge from '../common/StatusBadge'
import EmptyState from '../common/EmptyState'

const riskTone = { High: 'critical', Medium: 'warning', Low: 'info' }

// Preview list on the dashboard. Full table + filters come in Stage 5.
function ThreatAlerts({ alerts, onUpdate }) {
  const [openId, setOpenId] = useState(null)
  // If the pole selector hides this alert, its details hide too.
  const openAlert = alerts.find((a) => a.id === openId)

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p>SIMULATED ALERTS</p>
          <h3>Threat Alerts</h3>
        </div>
        <span className="alert-count">{alerts.length}</span>
      </div>

      {alerts.length === 0 ? (
        <EmptyState message="No open alerts for this selection." />
      ) : (
        <div className="alert-list">
          {alerts.map((alert) => (
            <button className="alert-item" key={alert.id} onClick={() => setOpenId(alert.id)}>
              <span className={`dot dot-${riskTone[alert.risk] === 'critical' ? 'red' : 'amber'}`}></span>
              <div className="alert-info">
                <div className="alert-meter">{alert.meterId} <small>· {alert.poleId}</small></div>
                <div className="alert-type">{alert.category}</div>
              </div>
              <div className="alert-right">
                <StatusBadge tone={riskTone[alert.risk]}>{alert.risk}</StatusBadge>
                <small>{alert.detectedAt} · {alert.status}</small>
              </div>
            </button>
          ))}
        </div>
      )}

      {openAlert && <AlertDetails alert={openAlert} onClose={() => setOpenId(null)} onUpdate={onUpdate} />}
    </div>
  )
}

export default ThreatAlerts
