import { transformers, feeders, poles } from '../data/mockNetwork'
import { meterReadings } from '../data/mockReadings'
import { getPoleEnergyBalance } from '../services/energyBalanceService'
import { getDiscrepancyStatus, isOpen } from '../utils/riskHelpers'
import { formatKwh, formatPercent } from '../utils/formatters'
import StatusBadge from '../components/common/StatusBadge'
import EmptyState from '../components/common/EmptyState'

const statusText = { normal: 'Normal', warning: 'Warning', critical: 'Critical', unknown: 'Incomplete data' }

function poleStatus(balance) {
  return getDiscrepancyStatus(balance.percentage, balance.completeness)
}

function Network({ alerts, selectedPoleId, onSelectPole }) {
  const pole = poles.find((p) => p.id === selectedPoleId)
  const balance = pole && getPoleEnergyBalance(pole.id)

  return (
    <>
      <div className="notice">Simulated network. Zones are not real geographic locations.</div>

      {transformers.map((transformer) => (
        <div className="panel" key={transformer.id}>
          <div className="tree-root">{transformer.name}</div>
          {feeders.filter((f) => f.transformerId === transformer.id).map((feeder) => (
            <div className="tree-feeder" key={feeder.id}>
              <div>{feeder.name}</div>
              <div className="tree-poles">
                {poles.filter((p) => p.feederId === feeder.id).map((p) => {
                  const status = poleStatus(getPoleEnergyBalance(p.id))
                  return (
                    <button key={p.id} className={`pole-node ${p.id === selectedPoleId ? 'selected' : ''}`}
                      onClick={() => onSelectPole(p.id)}>
                      <strong>{p.id}</strong>
                      <StatusBadge tone={status}>{statusText[status]}</StatusBadge>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      ))}

      <div className="panel">
        {!pole ? (
          <EmptyState message="Click a pole to see its details and meters." />
        ) : (
          <>
            <h3>{pole.id} · {pole.sector}</h3>
            <p className="pole-summary">
              Incoming {formatKwh(balance.incomingKwh)} kWh · Metered {formatKwh(balance.meteredKwh)} kWh ·
              Difference {formatKwh(balance.differenceKwh)} kWh ({formatPercent(balance.percentage)}) ·
              {' '}{balance.consumerCount} consumers ·
              {' '}{alerts.filter((a) => a.poleId === pole.id && isOpen(a)).length} open alert(s)
            </p>
            <div className="meter-grid">
              {meterReadings.filter((r) => r.poleId === pole.id).map((r) => {
                const flagged = alerts.some((a) => a.meterId === r.meterId && isOpen(a))
                return (
                  <div className={`meter-node ${flagged ? 'flagged' : ''}`} key={r.meterId}>
                    <strong>{r.meterId}</strong>
                    <span>{r.kwh === null ? 'No reading' : `${formatKwh(r.kwh)} kWh`}</span>
                    {flagged && <small>Open alert</small>}
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default Network
