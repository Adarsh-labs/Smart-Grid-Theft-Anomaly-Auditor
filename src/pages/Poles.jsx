import { feeders, poles } from '../data/mockNetwork'
import { getPoleEnergyBalance } from '../services/energyBalanceService'
import { formatKwh } from '../utils/formatters'
import { isOpen } from '../utils/riskHelpers'

function Poles({ alerts }) {
  return (
    <>
      <div className="notice">Simulated feeders and poles. Readings are for the last 24 hours.</div>

      {feeders.map((feeder) => (
        <div className="panel table-wrap" key={feeder.id}>
          <h3>{feeder.name}</h3>
          <table className="report-table">
            <thead><tr><th>Pole</th><th>Zone</th><th>Consumers</th><th>Incoming kWh</th><th>Metered kWh</th><th>Open alerts</th></tr></thead>
            <tbody>
              {poles.filter((p) => p.feederId === feeder.id).map((pole) => {
                const balance = getPoleEnergyBalance(pole.id)
                return (
                  <tr key={pole.id}>
                    <td>{pole.id}</td><td>{pole.sector}</td><td>{pole.consumerCount}</td>
                    <td>{formatKwh(balance.incomingKwh)}</td><td>{formatKwh(balance.meteredKwh)}</td>
                    <td>{alerts.filter((a) => a.poleId === pole.id && isOpen(a)).length}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ))}
    </>
  )
}

export default Poles
