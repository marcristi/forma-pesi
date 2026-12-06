import { describe, expect, it } from 'vitest'
import { generaDatiDemo } from './demo.js'
import { storico } from './progressione.js'
import { SCHEDA } from '../dati/scheda.js'

const oggi = new Date(2026, 11, 7) // lunedì 7 dicembre 2026

describe('generaDatiDemo', () => {
  const dati = generaDatiDemo(oggi)

  it('genera sempre gli stessi dati', () => {
    expect(generaDatiDemo(oggi)).toEqual(dati)
  })

  it('non crea allenamenti per oggi né per il futuro', () => {
    const date = Object.values(dati.sessioni).map((s) => s.data)
    expect(date.every((d) => d < '2026-12-07')).toBe(true)
  })

  it('usa solo esercizi della scheda, con il numero di serie previsto', () => {
    for (const sessione of Object.values(dati.sessioni)) {
      const giorno = SCHEDA.find((g) => g.id === sessione.giornoId)
      for (const es of giorno.esercizi) {
        expect(sessione.serie[es.id]).toHaveLength(es.serie)
      }
    }
  })

  it('fa salire i carichi nel tempo, senza mai scendere', () => {
    const s = storico(dati.sessioni, 'panca-piana')
    expect(s.length).toBeGreaterThan(4)
    for (let i = 1; i < s.length; i++) expect(s[i].kgMax).toBeGreaterThanOrEqual(s[i - 1].kgMax)
    expect(s[s.length - 1].kgMax).toBeGreaterThan(s[0].kgMax)
  })
})
