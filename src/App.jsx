import { useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import Topbar from './components/layout/Topbar'
import Dashboard from './pages/Dashboard'
import Network from './pages/Network'
import Alerts from './pages/Alerts'
import EnergyBalance from './pages/EnergyBalance'
import Consumers from './pages/Consumers'
import Investigations from './pages/Investigations'
import Analytics from './pages/Analytics'
import Reports from './pages/Reports'
import PlaceholderPage from './components/common/PlaceholderPage'
import { getEnergyBalance } from './services/energyBalanceService'
import { mockAlerts } from './data/mockAlerts'
import { isOpen } from './utils/riskHelpers'

// Title + description shown in the top bar for each page.
const pageInfo = {
  overview: ['Dashboard Overview', 'Energy balance and suspicious activity at a glance.'],
  network: ['Network Monitoring', 'Transformer → feeder → pole → meter hierarchy.'],
  poles: ['Poles and Feeders', 'Distribution segments and their readings.'],
  consumers: ['Consumers and Meters', 'Connected consumers and meter status.'],
  energy: ['Energy Balance', 'Incoming energy versus aggregated metered energy.'],
  analytics: ['AI Analytics', 'Anomaly detection and pattern classification.'],
  alerts: ['Threat Alerts', 'Filter, review and open suspicious alerts.'],
  investigations: ['Investigations', 'Assign, annotate and close investigations.'],
  reports: ['Reports', 'Summaries and exports.'],
  settings: ['Settings', 'Prototype configuration.'],
}

// Which stage will build each page (shown on placeholders).
const plannedStage = {
  network: 'Stage 4', poles: 'Stage 3', consumers: 'Stage 4', energy: 'Stage 3',
  analytics: 'Stage 6', alerts: 'Stage 5', investigations: 'Stage 5',
  reports: 'Stage 6', settings: 'Stage 6',
}

function App() {
  // React state: the page that is open, and the pole chosen in the top bar.
  const [activePage, setActivePage] = useState('overview')
  const [selectedPoleId, setSelectedPoleId] = useState('ALL')

  // Investigation changes, stored by alert id. Kept here so they survive page switching.
  const [cases, setCases] = useState({})
  const updateCase = (id, changes) =>
    setCases((old) => ({ ...old, [id]: { ...old[id], ...changes } }))
  const allAlerts = mockAlerts.map((a) => ({ ...a, ...cases[a.id] }))

  const balance = getEnergyBalance(selectedPoleId)
  const poleAlerts = allAlerts.filter(
    (a) => selectedPoleId === 'ALL' || a.poleId === selectedPoleId
  )

  const [title, description] = pageInfo[activePage]
  const pageHasSelector = ['overview', 'energy', 'poles'].includes(activePage)

  return (
    <div className="app">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        <Topbar
          title={title}
          description={description}
          selectedPoleId={selectedPoleId}
          onPoleChange={setSelectedPoleId}
          showPoleSelector={pageHasSelector}
          openAlerts={allAlerts.filter(isOpen).length}
        />

        <section className="page-content">
          {activePage === 'overview' && (
            <Dashboard balance={balance} alerts={poleAlerts} poleId={selectedPoleId} onUpdate={updateCase} />
          )}
          {activePage === 'network' && (
            <Network alerts={allAlerts} selectedPoleId={selectedPoleId} onSelectPole={setSelectedPoleId} />
          )}
          {activePage === 'analytics' && <Analytics />}
          {activePage === 'alerts' && <Alerts alerts={allAlerts} onUpdate={updateCase} />}
          {activePage === 'energy' && <EnergyBalance selectedPoleId={selectedPoleId} />}
          {activePage === 'consumers' && <Consumers alerts={allAlerts} />}
          {activePage === 'investigations' && <Investigations alerts={allAlerts} onUpdate={updateCase} />}
          {activePage === 'reports' && <Reports alerts={allAlerts} />}
          {!['overview', 'network', 'analytics', 'alerts', 'energy', 'consumers', 'investigations', 'reports'].includes(activePage) && (
            <PlaceholderPage title={title} stage={plannedStage[activePage]} />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
