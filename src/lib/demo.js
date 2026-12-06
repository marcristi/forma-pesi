import { SCHEDA, SETTIMANA } from '../dati/scheda.js'
import { oggiISO } from './date.js'
import { obiettivo, ultimaVolta } from './progressione.js'

// Carichi di partenza verosimili per i dati di esempio.
const CARICO_INIZIALE = {
  'panca-inclinata-manubri': 24,
  'panca-piana': 80,
  trazioni: 0,
  't-bar': 40,
  'alzate-laterali': 8,
  dip: 0,
  'hack-squat': 60,
  pressa: 120,
  'leg-extension': 35,
  'leg-curl': 30,
  adduttori: 40,
  'polpacci-piedi': 60,
  'lento-manubri': 18,
  'reverse-fly': 25,
  'curl-bilanciere': 25,
  'panca-scott': 20,
  'estensioni-testa': 18,
  'lat-machine': 50,
  'rematore-macchina': 30,
  'chest-press-inclinata': 50,
  'pec-deck': 40,
  'curl-inclinato': 10,
  'stacco-rumeno': 22,
  'bulgaro-smith': 30,
  'back-extension': 10,
  abduttori: 45,
  'polpacci-seduto': 40,
}

// Generatore di numeri casuali con seme: i dati di esempio sono sempre gli stessi.
function casuale(seme) {
  let s = seme
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

// Simula SETTIMANE settimane di allenamenti fino a ieri, seguendo la scheda
// e la stessa logica di progressione che usa l'app.
export function generaDatiDemo(oggi = new Date(), settimane = 8) {
  const caso = casuale(42)
  const sessioni = {}
  const cardio = {}
  const inizio = new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate() - settimane * 7)
  const ultimaSettimana = oggiISO(new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate() - 7))

  for (let d = new Date(inizio); oggiISO(d) < oggiISO(oggi); d.setDate(d.getDate() + 1)) {
    const data = oggiISO(d)
    const cosa = SETTIMANA[d.getDay()]
    // Ogni tanto un allenamento saltato, come nella realtà, ma non nell'ultima settimana:
    // chi apre la demo deve trovare "l'ultima volta" per ogni esercizio.
    if (caso() < 0.08 && data < ultimaSettimana) continue

    if (cosa === 'cardio') {
      cardio[data] = { minuti: String(30 + Math.round(caso() * 2) * 5), fatto: true }
      continue
    }
    const giorno = SCHEDA.find((g) => g.id === cosa)
    if (!giorno) continue

    const serie = {}
    for (const es of giorno.esercizi) {
      const ultima = ultimaVolta(sessioni, es.id, data)
      const ob = obiettivo(es, ultima)
      const kg = ob.kg ?? CARICO_INIZIALE[es.id] ?? 20
      // Ripetizioni di partenza: quelle dell'ultima volta, oppure il minimo dopo un aumento.
      const base = ultima && !ob.aumenta ? ultima.serie.map((s) => s.reps) : []
      serie[es.id] = Array.from({ length: es.serie }, (_, i) => {
        const prima = base[i] ?? es.repMin
        const migliora = caso() < 0.55 ? 1 : 0
        const stanchezza = i === es.serie - 1 && caso() < 0.3 ? 1 : 0
        const reps = Math.max(es.repMin - 1, Math.min(es.repMax, prima + migliora - stanchezza))
        return { kg: String(kg).replace('.', ','), reps: String(reps), fatta: true }
      })
    }
    sessioni[`${data}_${giorno.id}`] = { data, giornoId: giorno.id, serie }
  }

  return { versione: 1, sessioni, cardio }
}
