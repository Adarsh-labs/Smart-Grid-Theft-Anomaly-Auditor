import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { getHourlySeries } from '../../data/mockHourlyReadings'

function ConsumptionChart({ poleId }) {
  const data = getHourlySeries(poleId)

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p>SIMULATED · 24 HOURS</p>
          <h3>Incoming vs Metered Energy {poleId === 'ALL' ? '(all poles)' : `(${poleId})`}</h3>
        </div>
      </div>

      <div className="chart-box">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 16, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={11} />
            <YAxis stroke="var(--text-muted)" fontSize={11} unit=" kWh" width={70} />
            <Tooltip formatter={(value) => `${value} kWh`}
              contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }} />
            <Legend />
            <Line type="monotone" dataKey="incoming" name="Incoming (pole)" stroke="var(--cyan)" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="metered" name="Metered (consumers)" stroke="var(--green)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ConsumptionChart
