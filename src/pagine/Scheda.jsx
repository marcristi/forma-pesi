import { CARDIO, SCHEDA, SETTIMANA } from '../dati/scheda.js'
import { nomeGiorno } from '../lib/date.js'
import { minutiSecondi } from '../lib/timer.js'
import { useApriGuida } from '../componenti/GuidaEsercizio.jsx'

// Lunedì → domenica
const ORDINE = [1, 2, 3, 4, 5, 6, 0]

export default function Scheda() {
  const apriGuida = useApriGuida()
  return (
    <div className="pagina">
      <header className="pagina-testa">
        <p className="sopratitolo">5 giorni + cardio</p>
        <h1>La scheda</h1>
      </header>

      <section className="card regole">
        <h2>Le regole</h2>
        <dl>
          <dt>Progressione</dt>
          <dd>Quando in tutte le serie arrivi al numero più alto di ripetizioni, la volta dopo aumenti il carico. L'app te lo dice da sola.</dd>
          <dt>Intensità</dt>
          <dd>Sugli esercizi pesanti fermati a 1–2 ripetizioni dal cedimento. Sugli esercizi alle macchine l'ultima serie può arrivare al cedimento.</dd>
          <dt>Carico</dt>
          <dd>Stesso peso in tutte le serie. Se le ripetizioni calano, va bene così.</dd>
          <dt>Ginocchio</dt>
          <dd>Niente salti né cambi di direzione. Se un esercizio dà fastidio o instabilità, si cambia.</dd>
        </dl>
      </section>

      {ORDINE.map((indice) => {
        const cosa = SETTIMANA[indice]
        const giorno = SCHEDA.find((g) => g.id === cosa)
        if (!giorno) {
          return (
            <section key={indice} className="card giorno-scheda compatto">
              <p className="sopratitolo">{nomeGiorno(indice)}</p>
              <h2>{cosa === 'cardio' ? CARDIO.nome : 'Riposo'}</h2>
              {cosa === 'cardio' && <p className="meta">{CARDIO.descrizione}</p>}
            </section>
          )
        }
        return (
          <section key={indice} className="card giorno-scheda">
            <p className="sopratitolo">{nomeGiorno(indice)} · Giorno {giorno.id.slice(1)}</p>
            <h2>{giorno.nome} <span className="tenue">· {giorno.sottotitolo}</span></h2>
            <ol className="lista-esercizi">
              {giorno.esercizi.map((es) => (
                <li key={es.id}>
                  <button className="nome" onClick={() => apriGuida(es)}>{es.nome}</button>
                  <span className="dettaglio">
                    {es.serie}×{es.repMin === es.repMax ? es.repMin : `${es.repMin}–${es.repMax}`} · {minutiSecondi(es.recupero)}
                  </span>
                  {es.alternativa && <span className="alternativa">Alternativa: {es.alternativa}</span>}
                </li>
              ))}
            </ol>
          </section>
        )
      })}
    </div>
  )
}
