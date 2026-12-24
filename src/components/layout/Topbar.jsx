import { Bell, FlaskConical } from 'lucide-react'
import { poles } from '../../data/mockNetwork'

// Props come from App.jsx:
//   title / description -> which page is open
//   selectedPoleId + onPoleChange -> the pole selector (shared state)
function Topbar({ title, description, selectedPoleId, onPoleChange, showPoleSelector, openAlerts, onBellClick }) {
  return (
    <header className="topbar">
      <div>
        <p className="page-label">GRID AUDITOR</p>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
      </div>

      <div className="topbar-right">
        {showPoleSelector && (
          <label className="pole-select">
            <span>Segment</span>
            <select value={selectedPoleId} onChange={(e) => onPoleChange(e.target.value)}>
              <option value="ALL">All poles (TR-01)</option>
              {poles.map((pole) => (
                <option key={pole.id} value={pole.id}>{pole.id} · {pole.sector}</option>
              ))}
            </select>
          </label>
        )}

        <div className="demo-chip" title="All values on this dashboard are simulated.">
          <FlaskConical size={13} /> DEMO DATA
        </div>

        <button className="icon-button" aria-label="Notifications" onClick={onBellClick}>
          <Bell size={17} />
          {openAlerts > 0 && <span className="notif-count">{openAlerts}</span>}
        </button>

        <div className="user-profile">
          <div className="avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <small>Grid Operations</small>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Topbar
