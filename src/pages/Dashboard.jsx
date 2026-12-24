import { Users, Zap, Gauge, Scale, Activity, ShieldAlert } from 'lucide-react'
import StatCard from '../components/dashboard/StatCard'
import ThreatAlerts from '../components/dashboard/ThreatAlerts'
import ConsumptionChart from '../components/dashboard/ConsumptionChart'
import { formatKwh, formatPercent } from '../utils/formatters'
import { getDiscrepancyStatus, isOpen } from '../utils/riskHelpers'

// `balance` = energy-balance result, `alerts` = open alerts for the selected pole.
function Dashboard({ balance, alerts, poleId, onUpdate }) {
  const openCount = alerts.filter(isOpen).length
  const status = getDiscrepancyStatus(balance.percentage, balance.completeness)

  return (
    <>
      <div className="notice">
        Prototype with simulated data. No real meters, sensors, backend or trained model are connected.
        A discrepancy is a signal to investigate, not proof of theft.
      </div>

      <div className="stats-grid">
        <StatCard label="Monitored consumers" value={balance.consumerCount} icon={Users}
          note={`${balance.missingMeters} meter(s) not reporting`} tone={balance.missingMeters ? 'warning' : 'normal'} />
        <StatCard label="Incoming energy" value={formatKwh(balance.incomingKwh)} unit="kWh" icon={Zap}
          note={balance.interval} tone="info" />
        <StatCard label="Aggregated metered" value={formatKwh(balance.meteredKwh)} unit="kWh" icon={Gauge}
          note={`Data completeness ${formatPercent(balance.completeness)}`} tone="info" />
        <StatCard label="Energy discrepancy" value={formatKwh(balance.differenceKwh)} unit="kWh" icon={Scale}
          note={balance.missingMeters
            ? `${formatPercent(balance.percentage)} · provisional, ${balance.missingMeters} meter(s) missing`
            : `${formatPercent(balance.percentage)} of incoming`} tone={status} />
        <StatCard label="Average load" value={formatKwh(balance.averageLoadKw)} unit="kW" icon={Activity}
          note="Incoming kWh ÷ interval hours" tone="info" />
        <StatCard label="Open alerts" value={openCount} icon={ShieldAlert}
          note="Simulated, awaiting review" tone={openCount ? 'critical' : 'normal'} />
      </div>

      <ConsumptionChart poleId={poleId} />

      <ThreatAlerts alerts={alerts} onUpdate={onUpdate} />
    </>
  )
}

export default Dashboard
