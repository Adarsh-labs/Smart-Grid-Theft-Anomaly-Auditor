import { LayoutDashboard, Network, Cable, Users, Scale, BrainCircuit,
  ShieldAlert, ClipboardList, FileText, Settings, Zap } from 'lucide-react'

// One list describes the whole menu. To add a page later, add one line here.
const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'network', label: 'Network Monitoring', icon: Network },
  { id: 'poles', label: 'Poles and Feeders', icon: Cable },
  { id: 'consumers', label: 'Consumers and Meters', icon: Users },
  { id: 'energy', label: 'Energy Balance', icon: Scale },
  { id: 'analytics', label: 'AI Analytics', icon: BrainCircuit },
  { id: 'alerts', label: 'Threat Alerts', icon: ShieldAlert },
  { id: 'investigations', label: 'Investigations', icon: ClipboardList },
  { id: 'reports', label: 'Reports', icon: FileText },
  { id: 'settings', label: 'Settings', icon: Settings },
]

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Zap size={26} className="logo-icon" />
        <div>
          <h2>GRID</h2>
          <p>AUDITOR</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        <p>System Status</p>
        <div className="status">
          <span className="dot dot-amber"></span>
          Prototype · Mock Data
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
