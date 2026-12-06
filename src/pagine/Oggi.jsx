import { useState } from 'react'
import { CARDIO, SETTIMANA, trovaGiorno } from '../dati/scheda.js'
import { chiaveSessione, serieVuote } from '../lib/archivio.js'
import { inizialeGiorno, nomeGiorno, oggiISO, settimanaCorrente, daISO } from '../lib/date.js'
import { obiettivo, ultimaVolta } from '../lib/progressione.js'
import EsercizioCard from '../componenti/EsercizioCard.jsx'

const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']

export default function Oggi({ archivio, timer }) {
  const oggi = oggiISO()
  const dataOggi = daISO(oggi)
  const previsto = SETTIMANA[dataOggi.getDay()]
  const [scelto, setScelto] = useState(previsto)
  const { dati } = archivio

  return (
    <div className="pagina">
      <header className="pagina-testa">
        <p className="sopratitolo">{nomeGiorno(dataOggi.getDay())} {dataOggi.getDate()} {MESI[dataOggi.getMonth()]}</p>
        <h1>Forma <span className="accento">Pesi</span></h1>
      </header>

      <Settimana dati={dati} oggi={oggi} scelto={scelto} onScegli={setScelto} />

      {!archivio.demo && Object.keys(dati.sessioni).length === 0 && (
        <section className="card benvenuto">
          <div>
            <h2>Prima volta qui?</h2>
            <p className="meta">Guarda come funziona con otto settimane di allenamenti di esempio. I tuoi dati non vengono toccati.</p>
          </div>
          <button className="secondario" onClick={archivio.avviaDemo}>Prova con dati di esempio</button>
        </section>
      )}

      {scelto === 'riposo' && <Riposo />}
      {scelto === 'cardio' && <Cardio archivio={archivio} data={oggi} />}
      {trovaGiorno(scelto) && (
        <Allenamento giorno={trovaGiorno(scelto)} archivio={archivio} data={oggi} timer={timer} previsto={previsto === scelto} />
      )}
    </div>
  )
}

function Settimana({ dati, oggi, scelto, onScegli }) {
  const giorni = settimanaCorrente(daISO(oggi))
  const fatto = (iso) =>
    Object.values(dati.sessioni).some((s) => s.data === iso && Object.values(s.serie).some((righe) => righe.some((r) => r.fatta))) ||
    dati.cardio[iso]?.fatto

  // Ogni giorno della settimana è un pulsante: toccandolo apri il suo allenamento,
  // utile per recuperare un giorno saltato.
  return (
    <div className="settimana" role="tablist" aria-label="Questa settimana">
      {giorni.map((d) => {
        const iso = oggiISO(d)
        const cosa = SETTIMANA[d.getDay()]
        const etichetta = cosa === 'riposo' ? '–' : cosa === 'cardio' ? 'C' : `G${cosa.slice(1)}`
        const classi = [iso === oggi && 'oggi', fatto(iso) && 'fatto', scelto === cosa && 'scelto'].filter(Boolean).join(' ')
        return (
          <button key={iso} role="tab" aria-selected={scelto === cosa} className={classi} onClick={() => onScegli(cosa)}>
            <span className="giorno">{inizialeGiorno(d.getDay())}</span>
            <span className="cosa">{etichetta}</span>
          </button>
        )
      })}
    </div>
  )
}

function Riposo() {
  return (
    <section className="card vuota">
      <h2>Oggi riposo</h2>
      <p>Il muscolo cresce mentre recuperi. Mangia bene e dormi almeno sette ore.</p>
      <p className="piccolo">Se vuoi recuperare un allenamento saltato, tocca il suo giorno qui sopra.</p>
    </section>
  )
}

function Cardio({ archivio, data }) {
  const valori = archivio.dati.cardio[data] ?? { minuti: '', fatto: false }
  return (
    <section className="card">
      <h2>{CARDIO.nome}</h2>
      <p className="meta">{CARDIO.descrizione}</p>
      <label className="campo">
        <span>Minuti</span>
        <input
          inputMode="numeric"
          placeholder="35"
          value={valori.minuti ?? ''}
          onChange={(e) => archivio.impostaCardio(data, { minuti: e.target.value.replace(/\D/g, '') })}
        />
      </label>
      <button
        className={valori.fatto ? 'primario fatto' : 'primario'}
        onClick={() => archivio.impostaCardio(data, { fatto: !valori.fatto, minuti: valori.minuti || '35' })}
      >
        {valori.fatto ? 'Fatto ✓' : 'Segna come fatto'}
      </button>
    </section>
  )
}

function Allenamento({ giorno, archivio, data, timer, previsto }) {
  const sessione = archivio.dati.sessioni[chiaveSessione(data, giorno.id)]
  const totali = giorno.esercizi.reduce((t, e) => t + e.serie, 0)
  const fatte = giorno.esercizi.reduce(
    (t, e) => t + Math.min(e.serie, (sessione?.serie[e.id] ?? []).filter((s) => s.fatta).length),
    0,
  )
  const indice = Number(giorno.id.slice(1))

  return (
    <section>
      <div className="allenamento-testa">
        <div>
          <p className="sopratitolo">Giorno {indice}{previsto ? '' : ' · fuori programma'}</p>
          <h2>{giorno.nome} <span className="tenue">· {giorno.sottotitolo}</span></h2>
        </div>
        <div className="anello" style={{ '--p': totali ? fatte / totali : 0 }} aria-label={`${fatte} serie su ${totali}`}>
          <span>{fatte}<small>/{totali}</small></span>
        </div>
      </div>

      {giorno.esercizi.map((es) => {
        const ultima = ultimaVolta(archivio.dati.sessioni, es.id, data)
        return (
          <EsercizioCard
            key={es.id}
            esercizio={es}
            serie={sessione?.serie[es.id] ?? serieVuote(es)}
            ultima={ultima}
            obiettivo={obiettivo(es, ultima)}
            onAggiorna={(i, modifica) => archivio.aggiornaSerie(data, giorno.id, es, i, modifica)}
            onAggiungi={() => archivio.aggiungiSerie(data, giorno.id, es)}
            onSerieFatta={timer.avvia}
          />
        )
      })}

      {fatte >= totali && (
        <div className="card complimenti">
          <h2>Allenamento completato</h2>
          <p>Tutte le serie sono salvate. Ora mangia: il recupero comincia adesso.</p>
        </div>
      )}
    </section>
  )
}
