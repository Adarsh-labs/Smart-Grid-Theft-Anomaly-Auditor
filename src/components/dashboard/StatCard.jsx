// `tone` colours the small status text: normal | warning | critical | info | unknown
function StatCard({ label, value, unit, note, tone = 'info', icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-title">{label}</span>
        <span className={`stat-icon tone-${tone}`}>{Icon && <Icon size={16} />}</span>
      </div>

      <div className="stat-value">
        {value}
        {unit && <span className="stat-unit"> {unit}</span>}
      </div>

      <div className={`stat-note tone-${tone}`}>{note}</div>
    </div>
  )
}

export default StatCard
