import { useMemo, useState } from 'react'
import { eserciziUnici } from '../dati/scheda.js'
import { dataBreve, oggiISO, settimanaCorrente } from '../lib/date.js'
import { formattaKg, riassunto, storico } from '../lib/progressione.js'
import Grafico from '../componenti/Grafico.jsx'
import { IconaFreccia } from '../componenti/Icone.jsx'

export default function Progressi({ dati }) {
  const [selezionato, setSelezionato] = useState(null)
  const esercizi = useMemo(() => eserciziUnici(), [])

  if (selezionato) {
    const es = esercizi.find((e) => e.id === selezionato)
    return <Dettaglio esercizio={es} dati={dati} onIndietro={() => setSelezionato(null)} />
  }

  return (
    <div className="pagina">
      <header className="pagina-testa">
        <p className="sopratitolo">Come stai andando</p>
        <h1>Progressi</h1>
      </header>

      <Riepilogo dati={dati} />

      <section className="card lista">
        {esercizi.map((es) => {
          const s = storico(dati.sessioni, es.id)
          const ultimo = s[s.length - 1]
          const primo = s[0]
          const delta = ultimo && primo ? ultimo.kgMax - primo.kgMax : 0
          return (
            <button key={es.id} className="riga-esercizio" onClick={() => setSelezionato(es.id)}>
              <div>
                <span className="nome">{es.nome}</span>
                <span className="meta">{ultimo ? `${dataBreve(ultimo.data)} · ${riassunto(ultimo.serie)}` : 'Ancora nessun dato'}</span>
              </div>
              {delta > 0 && <span className="delta">+{formattaKg(delta)} kg</span>}
              <IconaFreccia />
            </button>
          )
        })}
      </section>
    </div>
  )
}

function Riepilogo({ dati }) {
  const giorniAllenati = new Set(
    Object.values(dati.sessioni)
      .filter((s) => Object.values(s.serie).some((r) => r.some((x) => x.fatta)))
      .map((s) => s.data),
  )
  const settimana = settimanaCorrente().map((d) => oggiISO(d))
  const questaSettimana = settimana.filter((d) => giorniAllenati.has(d)).length
  const meseCorrente = oggiISO().slice(0, 7)
  const questoMese = [...giorniAllenati].filter((d) => d.startsWith(meseCorrente)).length
  const serieTotali = Object.values(dati.sessioni).reduce(
    (t, s) => t + Object.values(s.serie).reduce((u, r) => u + r.filter((x) => x.fatta).length, 0),
    0,
  )

  return (
    <div className="riepilogo">
      <div className="card numero-grande">
        <strong>{questaSettimana}<small>/5</small></strong>
        <span>questa settimana</span>
      </div>
      <div className="card numero-grande">
        <strong>{questoMese}</strong>
        <span>allenamenti nel mese</span>
      </div>
      <div className="card numero-grande">
        <strong>{serieTotali}</strong>
        <span>serie in tutto</span>
      </div>
    </div>
  )
}

function Dettaglio({ esercizio, dati, onIndietro }) {
  const [campo, setCampo] = useState('kgMax')
  const s = storico(dati.sessioni, esercizio.id)
  const record = s.reduce((m, x) => (x.kgMax > (m?.kgMax ?? -Infinity) ? x : m), null)

  return (
    <div className="pagina">
      <button className="testo indietro" onClick={onIndietro}>
        <IconaFreccia verso="sinistra" /> Progressi
      </button>
      <header className="pagina-testa">
        <h1 className="titolo-esercizio">{esercizio.nome}</h1>
        {record && <p className="sopratitolo">Record: {formattaKg(record.kgMax)} kg il {dataBreve(record.data)}</p>}
      </header>

      <section className="card">
        <div className="interruttore" role="tablist">
          <button role="tab" aria-selected={campo === 'kgMax'} className={campo === 'kgMax' ? 'attiva' : ''} onClick={() => setCampo('kgMax')}>
            Carico
          </button>
          <button role="tab" aria-selected={campo === 'stima'} className={campo === 'stima' ? 'attiva' : ''} onClick={() => setCampo('stima')}>
            Massimale stimato
          </button>
        </div>
        <Grafico punti={s} campo={campo} />
        {campo === 'stima' && (
          <p className="piccolo">
            Il massimale stimato è il peso che potresti sollevare una volta sola, calcolato da carico e ripetizioni.
            Serve a confrontare allenamenti con ripetizioni diverse.
          </p>
        )}
      </section>

      <section className="card lista">
        <h2>Storico</h2>
        {s.length === 0 && <p className="meta">Quando farai questo esercizio, qui comparirà ogni allenamento.</p>}
        {[...s].reverse().map((x) => (
          <div key={x.data} className="riga-storico">
            <span className="data">{dataBreve(x.data)}</span>
            <span>{riassunto(x.serie)}</span>
          </div>
        ))}
      </section>
    </div>
  )
}
