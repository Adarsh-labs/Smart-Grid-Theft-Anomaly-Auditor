import { Construction } from 'lucide-react'

// Shown for pages we have not built yet — honest about what is planned.
function PlaceholderPage({ title, stage }) {
  return (
    <div className="placeholder">
      <Construction size={28} />
      <h3>{title}</h3>
      <p>Planned for {stage}. Not implemented yet.</p>
    </div>
  )
}

export default PlaceholderPage
