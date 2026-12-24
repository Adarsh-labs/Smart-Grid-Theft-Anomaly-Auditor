import { poles } from '../data/mockNetwork'
import { getPoleEnergyBalance } from '../services/energyBalanceService'
import { formatKwh, formatPercent } from '../utils/formatters'

// Puts quotes around every value. A leading = + - @ is neutralised so Excel
// does not run typed text as a formula.
function toCsvCell(value) {
  const text = String(value ?? '')
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text
  return `"${safe.replaceAll('"', '""')}"`
}

function Reports({ alerts }) {
  const poleRows = poles.map((pole) => {
    const b = getPoleEnergyBalance(pole.id)
    return [pole.id, formatKwh(b.incomingKwh), formatKwh(b.meteredKwh), formatKwh(b.differenceKwh),
      formatPercent(b.percentage), formatPercent(b.completeness)]
  })
  const poleHead = ['Pole', 'Incoming kWh', 'Metered kWh', 'Difference kWh', 'Difference %', 'Data complete']
  const alertHead = ['Alert', 'Meter', 'Pole', 'Category', 'Risk', 'Status', 'Assigned to', 'Note']
  const alertRows = alerts.map((a) => [a.id, a.meterId, a.poleId, a.category, a.risk, a.status,
    a.assignee || 'Unassigned', a.note || ''])

  function downloadCsv() {
    const rows = [['SIMULATED DEMO DATA - last 24 hours'], [], poleHead, ...poleRows, [], alertHead, ...alertRows]
    const csv = rows.map((row) => row.map(toCsvCell).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'grid-auditor-demo-report.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const renderTable = (title, head, rows) => (
    <div className="panel table-wrap">
      <h3>{title}</h3>
      <table className="report-table">
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>{row.map((cell, i) => <td key={head[i]}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <>
      <div className="notice">Simulated data. Differences are signals to investigate, not proof of theft.</div>
      <button className="close-button download-button" onClick={downloadCsv}>Download CSV</button>
      {renderTable('Energy balance by pole', poleHead, poleRows)}
      {renderTable('Alerts and investigations', alertHead, alertRows)}
    </>
  )
}

export default Reports
