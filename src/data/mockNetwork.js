// ============================================================
// mockNetwork.js  —  SIMULATED network structure (demo data)
// Hierarchy:  Transformer -> Feeder -> Pole -> Consumer (+ Meter)
// Nothing here comes from a real utility or real hardware.
// ============================================================

export const transformers = [
  { id: 'TR-01', name: 'Distribution Transformer TR-01', capacityKva: 500 },
]

export const feeders = [
  { id: 'FD-A', transformerId: 'TR-01', name: 'Feeder A (Residential)' },
  { id: 'FD-B', transformerId: 'TR-01', name: 'Feeder B (Mixed use)' },
]

// "sector" is a made-up label. These poles are NOT real geographic locations.
export const poles = [
  { id: 'P-A1', feederId: 'FD-A', sector: 'Simulated Zone A-1', consumerCount: 8 },
  { id: 'P-A2', feederId: 'FD-A', sector: 'Simulated Zone A-2', consumerCount: 8 },
  { id: 'P-A3', feederId: 'FD-A', sector: 'Simulated Zone A-3', consumerCount: 7 },
  { id: 'P-B1', feederId: 'FD-B', sector: 'Simulated Zone B-1', consumerCount: 8 },
  { id: 'P-B2', feederId: 'FD-B', sector: 'Simulated Zone B-2', consumerCount: 7 },
  { id: 'P-B3', feederId: 'FD-B', sector: 'Simulated Zone B-3', consumerCount: 7 },
]

// Build consumers one pole after another, so every consumer belongs to exactly
// one pole and meter numbers run MTR-1001, MTR-1002, ...
function buildConsumers() {
  const list = []
  let counter = 1
  poles.forEach((pole) => {
    for (let i = 0; i < pole.consumerCount; i++) {
      const number = 1000 + counter
      // every 9th consumer is a commercial connection (uses more energy)
      const type = counter % 9 === 0 ? 'Commercial' : 'Residential'
      list.push({
        id: `CON-${number}`,
        meterId: `MTR-${number}`,
        poleId: pole.id,
        type,
      })
      counter++
    }
  })
  return list
}

export const consumers = buildConsumers()
