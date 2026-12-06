import { describe, expect, it } from 'vitest'
import { obiettivo, ultimaVolta, riassunto, storico, numero } from './progressione.js'

const panca = { id: 'panca', serie: 3, repMin: 5, repMax: 5, incremento: 2.5 }
const laterali = { id: 'lat', serie: 4, repMin: 12, repMax: 15, incremento: 1 }

const fatta = (kg, reps) => ({ kg: String(kg), reps: String(reps), fatta: true })

describe('numero', () => {
  it('accetta la virgola come separatore decimale', () => {
    expect(numero('92,5')).toBe(92.5)
  })
  it('restituisce null per un campo vuoto', () => {
    expect(numero('')).toBeNull()
  })
})

describe('obiettivo', () => {
  it('senza storico chiede di trovare il carico', () => {
    const o = obiettivo(panca, null)
    expect(o.kg).toBeNull()
    expect(o.aumenta).toBe(false)
  })

  it('aumenta il carico se tutte le serie arrivano a repMax', () => {
    const ultima = { data: '2026-12-01', serie: [{ kg: 90, reps: 5 }, { kg: 90, reps: 5 }, { kg: 90, reps: 5 }] }
    const o = obiettivo(panca, ultima)
    expect(o.aumenta).toBe(true)
    expect(o.kg).toBe(92.5)
    expect(o.reps).toBe(5)
  })

  it('resta sullo stesso carico se una serie non arriva a repMax', () => {
    const ultima = { data: '2026-12-01', serie: [{ kg: 10, reps: 15 }, { kg: 10, reps: 15 }, { kg: 10, reps: 13 }, { kg: 10, reps: 12 }] }
    const o = obiettivo(laterali, ultima)
    expect(o.aumenta).toBe(false)
    expect(o.kg).toBe(10)
  })

  it('non aumenta se mancano serie', () => {
    const ultima = { data: '2026-12-01', serie: [{ kg: 90, reps: 5 }, { kg: 90, reps: 5 }] }
    expect(obiettivo(panca, ultima).aumenta).toBe(false)
  })

  it('usa il carico più alto se a metà esercizio il peso è stato abbassato', () => {
    const ultima = { data: '2026-12-01', serie: [{ kg: 90, reps: 5 }, { kg: 90, reps: 4 }, { kg: 80, reps: 6 }] }
    const o = obiettivo(panca, ultima)
    expect(o.kg).toBe(90)
    expect(o.aumenta).toBe(false)
  })
})

describe('ultimaVolta', () => {
  const sessioni = {
    a: { data: '2026-12-01', serie: { panca: [fatta(85, 5)] } },
    b: { data: '2026-12-04', serie: { panca: [fatta(90, 5), { kg: '95', reps: '3', fatta: false }] } },
    c: { data: '2026-12-08', serie: { panca: [fatta(92.5, 5)] } },
  }

  it('trova la sessione più recente prima della data', () => {
    const u = ultimaVolta(sessioni, 'panca', '2026-12-08')
    expect(u.data).toBe('2026-12-04')
  })

  it('ignora le serie non spuntate', () => {
    const u = ultimaVolta(sessioni, 'panca', '2026-12-08')
    expect(u.serie).toEqual([{ kg: 90, reps: 5 }])
  })

  it('restituisce null se non ci sono sessioni precedenti', () => {
    expect(ultimaVolta(sessioni, 'panca', '2026-11-01')).toBeNull()
  })
})

describe('riassunto e storico', () => {
  it('scrive un riassunto compatto con lo stesso carico', () => {
    expect(riassunto([{ kg: 90, reps: 5 }, { kg: 90, reps: 4 }])).toBe('90 kg · 5, 4')
  })

  it('ordina lo storico dal più vecchio al più recente', () => {
    const sessioni = {
      x: { data: '2026-12-08', serie: { panca: [fatta(92.5, 5)] } },
      y: { data: '2026-12-01', serie: { panca: [fatta(90, 5)] } },
    }
    expect(storico(sessioni, 'panca').map((s) => s.kgMax)).toEqual([90, 92.5])
  })
})
