const statuses = ['New', 'Under Review', 'Assigned', 'Field Verification Required', 'Resolved', 'False Positive']
const team = ['Adarsh Kumar', 'Anand Kumar', 'Ankit Kumar']

// onUpdate sends only the field that changed, e.g. { status: 'Resolved' }
function InvestigationForm({ alert, onUpdate }) {
  return (
    <div className="case-form">
      <label>
        Status
        <select value={alert.status} onChange={(e) => onUpdate(alert.id, { status: e.target.value })}>
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>

      <label>
        Assigned to
        <select value={alert.assignee ?? ''} onChange={(e) => onUpdate(alert.id, { assignee: e.target.value })}>
          <option value="">Unassigned</option>
          {team.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>

      <label className="case-note">
        Investigation note
        <textarea rows={3} value={alert.note ?? ''} placeholder="What was checked or found?"
          onChange={(e) => onUpdate(alert.id, { note: e.target.value })} />
      </label>

      <small>Demo only: changes are lost when the page reloads.</small>
    </div>
  )
}

export default InvestigationForm
