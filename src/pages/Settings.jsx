import { WARNING_PERCENT, CRITICAL_PERCENT } from '../utils/riskHelpers'
import { readingInterval } from '../data/mockReadings'

function Settings({ onReset }) {
  const rows = [
    ['Warning threshold (demo)', `${WARNING_PERCENT}% difference`],
    ['Critical threshold (demo)', `${CRITICAL_PERCENT}% difference`],
    ['Reading interval', readingInterval.label],
    ['Data source', 'Simulated data in src/data'],
    ['AI model', 'Isolation Forest, run offline from ml/'],
    ['Live IoT connection', 'Not connected yet'],
  ]

  return (
    <div className="panel table-wrap">
      <h3>Prototype configuration</h3>
      <table className="report-table">
        <tbody>
          {rows.map(([name, value]) => <tr key={name}><th>{name}</th><td>{value}</td></tr>)}
        </tbody>
      </table>
      <p><button className="close-button" onClick={onReset}>Reset investigation changes</button></p>
    </div>
  )
}

export default Settings
