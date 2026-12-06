import { useCallback, useEffect, useState } from 'react'

// Tutti i dati stanno nel localStorage del telefono: niente server, niente account.
// La chiave contiene la versione, così in futuro si può cambiare formato senza rompere nulla.
const CHIAVE = 'forma-palestra-v1'

const VUOTO = { versione: 1, sessioni: {}, cardio: {} }

function leggi() {
  try {
    const testo = localStorage.getItem(CHIAVE)
    if (!testo) return VUOTO
    return valida(JSON.parse(testo)) ?? VUOTO
  } catch {
    return VUOTO
  }
}

function scrivi(dati) {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(dati))
  } catch {
    // Spazio pieno o salvataggio bloccato: i dati restano in memoria finché l'app è aperta.
  }
}

// Controlla che un oggetto (letto o importato) abbia la forma giusta.
export function valida(dati) {
  if (!dati || typeof dati !== 'object') return null
  if (typeof dati.sessioni !== 'object' || dati.sessioni === null) return null
  return {
    versione: 1,
    sessioni: dati.sessioni,
    cardio: typeof dati.cardio === 'object' && dati.cardio !== null ? dati.cardio : {},
  }
}

export function chiaveSessione(data, giornoId) {
  return `${data}_${giornoId}`
}

export function serieVuote(esercizio) {
  return Array.from({ length: esercizio.serie }, () => ({ kg: '', reps: '', fatta: false }))
}

export function useArchivio() {
  const [dati, setDati] = useState(leggi)

  // Ogni modifica viene salvata subito.
  useEffect(() => {
    scrivi(dati)
  }, [dati])

  // Aggiorna una singola serie di un esercizio; crea la sessione se non esiste ancora.
  const aggiornaSerie = useCallback((data, giornoId, esercizio, indice, modifica) => {
    setDati((prima) => {
      const chiave = chiaveSessione(data, giornoId)
      const sessione = prima.sessioni[chiave] ?? { data, giornoId, serie: {} }
      const serie = [...(sessione.serie[esercizio.id] ?? serieVuote(esercizio))]
      serie[indice] = { ...serie[indice], ...modifica }
      return {
        ...prima,
        sessioni: {
          ...prima.sessioni,
          [chiave]: { ...sessione, serie: { ...sessione.serie, [esercizio.id]: serie } },
        },
      }
    })
  }, [])

  const aggiungiSerie = useCallback((data, giornoId, esercizio) => {
    setDati((prima) => {
      const chiave = chiaveSessione(data, giornoId)
      const sessione = prima.sessioni[chiave] ?? { data, giornoId, serie: {} }
      const serie = [...(sessione.serie[esercizio.id] ?? serieVuote(esercizio)), { kg: '', reps: '', fatta: false }]
      return {
        ...prima,
        sessioni: {
          ...prima.sessioni,
          [chiave]: { ...sessione, serie: { ...sessione.serie, [esercizio.id]: serie } },
        },
      }
    })
  }, [])

  const impostaCardio = useCallback((data, valori) => {
    setDati((prima) => ({
      ...prima,
      cardio: { ...prima.cardio, [data]: { ...(prima.cardio[data] ?? {}), ...valori } },
    }))
  }, [])

  const sostituisci = useCallback((nuovi) => setDati(nuovi), [])
  const cancellaTutto = useCallback(() => setDati(VUOTO), [])

  return { dati, aggiornaSerie, aggiungiSerie, impostaCardio, sostituisci, cancellaTutto }
}
