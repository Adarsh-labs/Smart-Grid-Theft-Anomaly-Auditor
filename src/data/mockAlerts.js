// ============================================================
// mockAlerts.js — SIMULATED alerts. These are NOT output of a trained model.
// Every meterId / poleId below exists in mockNetwork.js.
// ============================================================

export const mockAlerts = [
  { id: 'ALT-001', poleId: 'P-A2', meterId: 'MTR-1012', category: 'Possible meter bypass',
    risk: 'High', status: 'New', detectedAt: '2 min ago' },
  { id: 'ALT-002', poleId: 'P-B1', meterId: 'MTR-1031', category: 'Peak-period anomaly',
    risk: 'High', status: 'Under Review', detectedAt: '8 min ago' },
  { id: 'ALT-003', poleId: 'P-A3', meterId: 'MTR-1019', category: 'Clock irregularity',
    risk: 'Medium', status: 'New', detectedAt: '15 min ago' },
  { id: 'ALT-004', poleId: 'P-B2', meterId: 'MTR-1038', category: 'Unusual consumption',
    risk: 'Medium', status: 'Assigned', detectedAt: '23 min ago' },
]
