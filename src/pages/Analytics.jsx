import results from '../data/modelResults.json'

function Analytics() {
  return (
    <>
      <div className="notice">
        Offline results from ml/train_model.py on SIMULATED 60-day data. Not live, not real-world
        accuracy, and separate from the 24-hour data on the Overview page.
      </div>

      <div className="panel table-wrap">
        <h3>Isolation Forest vs simple rule</h3>
        <table className="report-table">
          <thead><tr><th>Method</th><th>Precision</th><th>Recall</th><th>F1</th></tr></thead>
          <tbody>
            {results.scores.map((s) => (
              <tr key={s.name}><td>{s.name}</td><td>{s.precision}</td><td>{s.recall}</td><td>{s.f1}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="panel table-wrap">
        <h3>Meters flagged by the model (3 or more days)</h3>
        <table className="report-table">
          <thead><tr><th>Meter</th><th>Flagged days</th><th>What we simulated</th></tr></thead>
          <tbody>
            {results.meters.map((m) => (
              <tr key={m.meterId}><td>{m.meterId}</td><td>{m.flaggedDays}</td><td>{m.truth}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Analytics
