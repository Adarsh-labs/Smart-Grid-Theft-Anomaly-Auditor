import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { getMeterEvidence } from '../../data/mockHourlyReadings'
import EmptyState from '../common/EmptyState'
import InvestigationForm from './InvestigationForm'

function AlertDetails({ alert, onClose, onUpdate }) {
  const evidence = getMeterEvidence(alert.meterId)

  return (
    <div className="alert-details">
      <div className="details-header">
        <strong>{alert.id} · {alert.meterId} · {alert.category}</strong>
        <button className="close-button" onClick={onClose}>Close</button>
      </div>

      {evidence === null ? (
        <EmptyState message="No reading received from this meter. Check communication before drawing conclusions." />
      ) : (
        <>
          <p>
            {evidence.dropPercent > 30
              ? `Usage after 14:00 is ${evidence.dropPercent}% below what the morning pattern suggests. Field check advised.`
              : 'The simulated hourly data shows no unusual drop for this meter.'}
          </p>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={evidence.series} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={11} />
                <YAxis stroke="var(--text-muted)" fontSize={11} unit=" kWh" width={70} />
                <Tooltip formatter={(value) => `${value} kWh`}
                  contentStyle={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }} />
                <Legend />
                <Line dataKey="expected" name="Expected" stroke="var(--text-muted)" strokeDasharray="5 5" dot={false} />
                <Line dataKey="actual" name="Actual" stroke="var(--red)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      <InvestigationForm alert={alert} onUpdate={onUpdate} />
    </div>
  )
}

export default AlertDetails
