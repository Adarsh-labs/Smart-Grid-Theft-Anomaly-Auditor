import ThreatAlerts from '../components/dashboard/ThreatAlerts'
import EmptyState from '../components/common/EmptyState'
import { isOpen } from '../utils/riskHelpers'

// A case is "started" once someone changes the status, assigns it or adds a note.
function isStarted(alert) {
  return alert.status !== 'New' || Boolean(alert.assignee) || Boolean(alert.note)
}

function Investigations({ alerts, onUpdate }) {
  const started = alerts.filter(isStarted)
  const open = started.filter(isOpen)

  return (
    <>
      <div className="notice">
        {started.length} case(s) started · {open.length} in progress · {started.length - open.length} closed.
        Demo only: changes are lost on reload.
      </div>

      {started.length === 0 ? (
        <div className="panel">
          <EmptyState message="No cases yet. Open an alert on the Threat Alerts page and change its status." />
        </div>
      ) : (
        <ThreatAlerts alerts={started} onUpdate={onUpdate} />
      )}
    </>
  )
}

export default Investigations
