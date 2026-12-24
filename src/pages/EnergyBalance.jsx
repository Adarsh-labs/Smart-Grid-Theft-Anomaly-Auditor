import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { poles } from '../data/mockNetwork'
import { getPoleEnergyBalance } from '../services/energyBalanceService'
import { getDiscrepancyStatus } from '../utils/riskHelpers'
import { formatKwh, formatPercent } from '../utils/formatters'
import StatusBadge from '../components/common/StatusBadge'
import ConsumptionChart from '../components/dashboard/ConsumptionChart'

const statusText = { normal: 'Normal', warning: 'Warning', critical: 'Critical', unknown: 'Incomplete data' }

function EnergyBalance({ selectedPoleId }) {
  const rows = poles.map((pole) => getPoleEnergyBalance(pole.id))

  return (
    <>
      <div className="notice">
        Simulated data. Difference = Incoming − Metered. It can come from technical losses,
        missing readings, meter faults or theft.
      </div>

      <div className="panel">
        <h3>Incoming vs metered by pole (kWh)</h3>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="poleId" stroke="var(--text-muted)" fontSize={11} />
              <YAxis stroke="var(--text-muted)" fontSize={11} />
              <Tooltip formatter={(value) => `${formatKwh(value)} kWh`} cursor={{ fill: 'var(--surface-2)' }}
                contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }} />
              <Legend />
              <Bar dataKey="incomingKwh" name="Incoming" fill="var(--cyan)" />
              <Bar dataKey="meteredKwh" name="Metered" fill="var(--green)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel table-wrap">
        <table className="report-table">
          <thead><tr><th>Pole</th><th>Difference kWh</th><th>Difference %</th><th>Data complete</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((row) => {
              const status = getDiscrepancyStatus(row.percentage, row.completeness)
              return (
                <tr key={row.poleId}>
                  <td>{row.poleId}</td>
                  <td>{formatKwh(row.differenceKwh)}</td>
                  <td>{formatPercent(row.percentage)}</td>
                  <td>{formatPercent(row.completeness)}</td>
                  <td><StatusBadge tone={status}>{statusText[status]}</StatusBadge></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Hourly view follows the Segment selector in the top bar */}
      <ConsumptionChart poleId={selectedPoleId} />
    </>
  )
}

export default EnergyBalance
