import { useState } from 'react'
import Sidebar from './components/layout/Sidebar'
import Topbar from './components/layout/Topbar'
import Dashboard from './pages/Dashboard'
import PlaceholderPage from './components/common/PlaceholderPage'
import { getEnergyBalance } from './services/energyBalanceService'
import { mockAlerts } from './data/mockAlerts'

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

  const balance = getEnergyBalance(selectedPoleId)
  const openAlerts = mockAlerts.filter(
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
          openAlerts={mockAlerts.length}
        />

        <section className="page-content">
          {activePage === 'overview'
            ? <Dashboard balance={balance} alerts={openAlerts} poleId={selectedPoleId} />
            : <PlaceholderPage title={title} stage={plannedStage[activePage]} />}
        </section>
      </main>
    </div>
  )
}

export default App
