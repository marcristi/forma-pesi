import { useRef } from 'react'
import { formattaKg, numero, riassunto } from '../lib/progressione.js'
import { minutiSecondi } from '../lib/timer.js'
import { dataBreve } from '../lib/date.js'
import { IconaInfo, IconaSpunta, IconaSu } from './Icone.jsx'
import { useApriGuida } from './GuidaEsercizio.jsx'

export default function EsercizioCard({ esercizio, serie, ultima, obiettivo, onAggiorna, onAggiungi, onSerieFatta }) {
  const campiKg = useRef([])
  const apriGuida = useApriGuida()
  const fatte = serie.filter((s) => s.fatta).length
  const completo = fatte >= esercizio.serie

  // Valori suggeriti per una riga. Kg: quelli della serie prima, altrimenti l'obiettivo.
  // Ripetizioni: se il carico resta uguale, una in più di quelle fatte l'ultima volta
  // nella stessa serie (senza superare il massimo); se il carico sale, si riparte dal minimo.
  function suggerito(indice) {
    const precedente = serie.slice(0, indice).reverse().find((s) => numero(s.kg) !== null)
    const stessaSerie = ultima?.serie[indice]
    let reps = obiettivo.reps
    if (!obiettivo.aumenta && stessaSerie) reps = Math.min(esercizio.repMax, stessaSerie.reps + 1)
    return {
      kg: precedente ? numero(precedente.kg) : obiettivo.kg,
      reps,
    }
  }

  function spunta(indice) {
    const riga = serie[indice]
    if (riga.fatta) {
      onAggiorna(indice, { fatta: false })
      return
    }
    const s = suggerito(indice)
    const kg = numero(riga.kg) ?? s.kg
    const reps = numero(riga.reps) ?? s.reps
    if (kg === null || reps === null) {
      campiKg.current[indice]?.focus()
      return
    }
    // Un tocco sulla spunta conferma i valori suggeriti se i campi sono vuoti.
    onAggiorna(indice, { kg: String(kg), reps: String(reps), fatta: true })
    onSerieFatta(esercizio.recupero)
  }

  return (
    <article className={`card esercizio ${completo ? 'completo' : ''}`}>
      <header className="esercizio-testa">
        <button className="esercizio-titolo" onClick={() => apriGuida(esercizio)}>
          <img className="miniatura" src={`/esercizi/${esercizio.id}-1.webp`} alt="" loading="lazy" decoding="async" />
          <span className="esercizio-testo">
            <span className="esercizio-nome">{esercizio.nome}</span>
            <span className="meta">
              {esercizio.serie} × {esercizio.repMin === esercizio.repMax ? esercizio.repMin : `${esercizio.repMin}–${esercizio.repMax}`}
              <span className="punto">·</span>
              recupero {minutiSecondi(esercizio.recupero)}
            </span>
            <span className="come-si-fa"><IconaInfo /> Come si fa</span>
          </span>
        </button>
        <span className={`contatore ${completo ? 'ok' : ''}`}>{fatte}/{esercizio.serie}</span>
      </header>

      {(esercizio.nota || esercizio.alternativa) && (
        <div className="note">
          {esercizio.nota && <p>{esercizio.nota}</p>}
          {esercizio.alternativa && <p><span className="etichetta">In alternativa</span> {esercizio.alternativa}</p>}
        </div>
      )}

      <div className="riferimenti">
        <div>
          <span className="etichetta">Ultima volta</span>
          <span>{ultima ? `${dataBreve(ultima.data)} · ${riassunto(ultima.serie)}` : 'Prima volta'}</span>
        </div>
        <div className={obiettivo.aumenta ? 'aumenta' : ''}>
          <span className="etichetta">Oggi</span>
          <span>
            {obiettivo.aumenta && <IconaSu />} {obiettivo.testo}
          </span>
        </div>
      </div>

      <div className="serie-tabella" role="table">
        <div className="serie-riga intestazione" role="row">
          <span role="columnheader">Serie</span>
          <span role="columnheader">Kg</span>
          <span role="columnheader">Rip.</span>
          <span role="columnheader" className="vuoto" />
        </div>
        {serie.map((riga, i) => {
          const s = suggerito(i)
          return (
            <div key={i} className={`serie-riga ${riga.fatta ? 'fatta' : ''}`} role="row">
              <span className="numero-serie">{i + 1}</span>
              <input
                ref={(el) => (campiKg.current[i] = el)}
                inputMode="decimal"
                aria-label={`Kg serie ${i + 1}`}
                placeholder={s.kg === null ? 'kg' : formattaKg(s.kg)}
                value={riga.kg}
                onChange={(e) => onAggiorna(i, { kg: e.target.value.replace('.', ',') })}
              />
              <input
                inputMode="numeric"
                aria-label={`Ripetizioni serie ${i + 1}`}
                placeholder={String(s.reps)}
                value={riga.reps}
                onChange={(e) => onAggiorna(i, { reps: e.target.value.replace(/\D/g, '') })}
              />
              <button
                className="spunta"
                aria-label={riga.fatta ? `Annulla serie ${i + 1}` : `Serie ${i + 1} fatta`}
                aria-pressed={riga.fatta}
                onClick={() => spunta(i)}
              >
                <IconaSpunta />
              </button>
            </div>
          )
        })}
      </div>
      <button className="testo aggiungi" onClick={onAggiungi}>+ Aggiungi una serie</button>
    </article>
  )
}
