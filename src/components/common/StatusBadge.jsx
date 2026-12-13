// A small coloured pill. `tone` is one of: normal | warning | critical | info | unknown
function StatusBadge({ tone = 'info', children }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export default StatusBadge
