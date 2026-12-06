import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { GUIDA, immaginiEsercizio } from './guida.js'
import { eserciziUnici } from './scheda.js'

describe('guida agli esercizi', () => {
  for (const es of eserciziUnici()) {
    it(`${es.nome}: ha testi e foto`, () => {
      const g = GUIDA[es.id]
      expect(g, 'manca la guida').toBeDefined()
      expect(g.muscoli.length).toBeGreaterThan(0)
      expect(g.esecuzione.length).toBeGreaterThanOrEqual(3)
      expect(g.errori.length).toBeGreaterThanOrEqual(2)
      for (const foto of immaginiEsercizio(es.id)) {
        expect(existsSync(`public${foto}`), `manca ${foto}`).toBe(true)
      }
    })
  }
})
