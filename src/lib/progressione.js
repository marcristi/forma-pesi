// Doppia progressione: si lavora dentro un intervallo di ripetizioni.
// Quando in tutte le serie previste arrivi a repMax con lo stesso carico,
// la volta dopo aumenti il carico e riparti da repMin.

export function numero(valore) {
  if (valore === '' || valore === null || valore === undefined) return null
  const n = Number(String(valore).replace(',', '.'))
  return Number.isFinite(n) ? n : null
}

// Le serie fatte davvero (spuntate e con kg e ripetizioni validi).
export function serieValide(serie = []) {
  return serie
    .filter((s) => s.fatta)
    .map((s) => ({ kg: numero(s.kg), reps: numero(s.reps) }))
    .filter((s) => s.kg !== null && s.reps !== null)
}

// L'ultima sessione, prima della data indicata, in cui l'esercizio è stato fatto.
export function ultimaVolta(sessioni, esercizioId, primaDi) {
  const candidati = Object.values(sessioni)
    .filter((s) => s.data < primaDi)
    .map((s) => ({ data: s.data, serie: serieValide(s.serie?.[esercizioId]) }))
    .filter((s) => s.serie.length > 0)
    .sort((a, b) => (a.data < b.data ? 1 : -1))
  return candidati[0] ?? null
}

function arrotonda(kg) {
  return Math.round(kg * 100) / 100
}

// Cosa fare oggi, guardando l'ultima volta.
export function obiettivo(esercizio, ultima) {
  if (!ultima) {
    return {
      kg: null,
      reps: esercizio.repMax,
      aumenta: false,
      testo: `Trova il carico: ${esercizio.repMin}–${esercizio.repMax} ripetizioni con 1–2 ancora in canna`,
    }
  }

  // Il carico di riferimento è il più alto usato l'ultima volta.
  const kg = Math.max(...ultima.serie.map((s) => s.kg))
  const alCarico = ultima.serie.filter((s) => s.kg === kg)
  const completato =
    alCarico.length >= esercizio.serie && alCarico.every((s) => s.reps >= esercizio.repMax)

  if (completato) {
    const nuovo = arrotonda(kg + esercizio.incremento)
    return {
      kg: nuovo,
      reps: esercizio.repMin,
      aumenta: true,
      testo: `Aumenta a ${formattaKg(nuovo)} kg e riparti da ${esercizio.repMin} ripetizioni`,
    }
  }

  return {
    kg,
    reps: esercizio.repMax,
    aumenta: false,
    testo: `Resta a ${formattaKg(kg)} kg e aggiungi una ripetizione dove puoi`,
  }
}

export function formattaKg(kg) {
  if (kg === null || kg === undefined) return '–'
  return String(arrotonda(kg)).replace('.', ',')
}

// Riassunto leggibile, per esempio "90 kg · 5, 5, 5, 4".
export function riassunto(serie) {
  if (!serie || serie.length === 0) return ''
  const carichi = [...new Set(serie.map((s) => s.kg))]
  if (carichi.length === 1) {
    return `${formattaKg(carichi[0])} kg · ${serie.map((s) => s.reps).join(', ')}`
  }
  return serie.map((s) => `${formattaKg(s.kg)}×${s.reps}`).join(', ')
}

// Massimale stimato con la formula di Epley: serve a confrontare
// serie con carichi e ripetizioni diversi.
export function massimaleStimato(kg, reps) {
  if (reps <= 1) return kg
  return kg * (1 + reps / 30)
}

// Lo storico di un esercizio, dalla sessione più vecchia alla più recente.
export function storico(sessioni, esercizioId) {
  return Object.values(sessioni)
    .map((s) => ({ data: s.data, serie: serieValide(s.serie?.[esercizioId]) }))
    .filter((s) => s.serie.length > 0)
    .sort((a, b) => (a.data < b.data ? -1 : 1))
    .map((s) => {
      const kgMax = Math.max(...s.serie.map((x) => x.kg))
      const stima = Math.max(...s.serie.map((x) => massimaleStimato(x.kg, x.reps)))
      return { ...s, kgMax, stima: arrotonda(stima) }
    })
}
