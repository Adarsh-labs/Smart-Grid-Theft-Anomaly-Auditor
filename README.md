# Smart Grid Theft & Anomaly Auditor (Grid Auditor)

A final-year B.Tech academic prototype that helps electricity utility staff decide **what to investigate**. It compares the energy entering a pole with the energy recorded by its consumer meters, and flags unusual consumption.

> A flag or an energy difference is a signal to investigate. It is **not proof of theft**.

## What is built

- Dashboard with energy-balance indicators and an hourly comparison chart
- Network view (transformer → feeder → pole → meter), poles and consumers pages
- Rule-based alerts with status, assignment and notes
- CSV report download
- Offline Isolation Forest experiment in Python

## What is not built yet

- Backend API and database (investigation changes are lost on reload)
- Live IoT or smart-meter data
- Theft-type classification
- Testing on real utility data

All data in this project is **simulated**.

## Run the dashboard

Requires Node.js.

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Run the model (Windows)

Requires Python.

```bash
cd ml
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python train_model.py
```

The script writes `src/data/modelResults.json`, which the AI Analytics page displays.

## Model results on simulated data

|                     Method                   | Precision | Recall | F1   |
|----------------------------------------------|-----------|--------|------|
| Isolation Forest                             | 0.93      | 0.89   | 0.91 |
| Simple rule (< 0.6 of recent usage)          | 0.93      | 0.73   | 0.82 |
| Long-term rule (< 0.7 of early usage)        | 0.93      | 0.76   | 0.84 |

The simulated data contains sudden drops, gradual reductions and one honest holiday (a false alarm). The model's `contamination` setting (0.10) was chosen after seeing results on simulated data, so these scores are not evidence of real-world accuracy.

## Team

- Adarsh Kumar: team leader, data science and AI/ML
- Anand Kumar: IoT and hardware
- Ankit Kumar: web development

## Tech stack

React, Vite, JavaScript, CSS, Recharts, Lucide icons, Python, pandas, scikit-learn.
