import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { GUIDA, immaginiEsercizio } from '../dati/guida.js'
import { IconaChiudi } from './Icone.jsx'

// Il contesto permette a qualsiasi componente di aprire la guida
// senza passare la funzione di padre in figlio.
const ContestoGuida = createContext(() => {})

export function useApriGuida() {
  return useContext(ContestoGuida)
}

export function FornitoreGuida({ children }) {
  const [esercizio, setEsercizio] = useState(null)
  const apri = useCallback((es) => setEsercizio(es), [])
  const chiudi = useCallback(() => setEsercizio(null), [])

  return (
    <ContestoGuida.Provider value={apri}>
      {children}
      {esercizio && <Foglio esercizio={esercizio} onChiudi={chiudi} />}
    </ContestoGuida.Provider>
  )
}

function Foglio({ esercizio, onChiudi }) {
  const guida = GUIDA[esercizio.id]
  const chiudiRef = useRef(null)

  // Esc chiude il foglio; mentre è aperto la pagina sotto non scorre.
  useEffect(() => {
    const tasto = (e) => e.key === 'Escape' && onChiudi()
    document.addEventListener('keydown', tasto)
    document.body.classList.add('bloccato')
    chiudiRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', tasto)
      document.body.classList.remove('bloccato')
    }
  }, [onChiudi])

  const video = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${esercizio.nome} esecuzione corretta`)}`

  return (
    <div className="foglio-sfondo" onClick={onChiudi}>
      <section
        className="foglio"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titolo-guida"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="foglio-maniglia" aria-hidden="true" />
        <header className="foglio-testa">
          <h2 id="titolo-guida">{esercizio.nome}</h2>
          <button ref={chiudiRef} className="foglio-chiudi" onClick={onChiudi} aria-label="Chiudi">
            <IconaChiudi />
          </button>
        </header>

        {guida && <Movimento id={esercizio.id} nome={esercizio.nome} />}

        {guida && (
          <ul className="muscoli" aria-label="Muscoli allenati">
            {guida.muscoli.map((m) => <li key={m}>{m}</li>)}
          </ul>
        )}

        {(esercizio.nota || esercizio.alternativa) && (
          <div className="foglio-nota">
            {esercizio.nota && <p>{esercizio.nota}</p>}
            {esercizio.alternativa && <p>In alternativa: {esercizio.alternativa}</p>}
          </div>
        )}

        {guida && (
          <>
            <h3 className="foglio-sezione">Come si fa</h3>
            <ol className="passi">
              {guida.esecuzione.map((p) => <li key={p}>{p}</li>)}
            </ol>

            <h3 className="foglio-sezione evitare">Da evitare</h3>
            <ul className="errori">
              {guida.errori.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </>
        )}

        <a className="secondario video" href={video} target="_blank" rel="noreferrer">
          Guarda un video su YouTube
        </a>
        <p className="crediti">Foto: Free Exercise DB, pubblico dominio</p>
      </section>
    </div>
  )
}

// Le due foto (inizio e fine del movimento) si alternano da sole.
// Chi ha attivato "riduci movimento" nel telefono le cambia a mano.
function Movimento({ id, nome }) {
  const [fase, setFase] = useState(0)
  const [automatico, setAutomatico] = useState(
    () => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  const foto = immaginiEsercizio(id)

  useEffect(() => {
    if (!automatico) return
    const t = setInterval(() => setFase((f) => 1 - f), 1400)
    return () => clearInterval(t)
  }, [automatico])

  return (
    <figure className="movimento">
      <div className="movimento-foto">
        {foto.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={i === 0 ? `${nome}, posizione iniziale` : `${nome}, posizione finale`}
            className={fase === i ? 'visibile' : ''}
            decoding="async"
          />
        ))}
      </div>
      <figcaption className="movimento-fasi">
        {['Inizio', 'Fine'].map((etichetta, i) => (
          <button
            key={etichetta}
            className={fase === i ? 'attiva' : ''}
            aria-pressed={fase === i}
            onClick={() => {
              setAutomatico(false)
              setFase(i)
            }}
          >
            {etichetta}
          </button>
        ))}
      </figcaption>
    </figure>
  )
}
