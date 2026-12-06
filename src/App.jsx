import { useRef, useState } from 'react'
import { useArchivio } from './lib/archivio.js'
import { useTimer } from './lib/timer.js'
import Oggi from './pagine/Oggi.jsx'
import Scheda from './pagine/Scheda.jsx'
import Progressi from './pagine/Progressi.jsx'
import Altro from './pagine/Altro.jsx'
import BarraSchede from './componenti/BarraSchede.jsx'
import TimerRecupero from './componenti/TimerRecupero.jsx'
import Presentazione from './componenti/Presentazione.jsx'
import { FornitoreGuida } from './componenti/GuidaEsercizio.jsx'

export default function App() {
  const [pagina, setPagina] = useState('oggi')
  const archivio = useArchivio()
  const timer = useTimer()
  const scorrimento = useRef(null)

  function cambiaPagina(nuova) {
    setPagina(nuova)
    // Sul telefono scorre la finestra, sul PC il riquadro del telefono: torniamo in cima in entrambi i casi.
    window.scrollTo({ top: 0 })
    scorrimento.current?.scrollTo({ top: 0 })
  }

  return (
    <div className="pagina-intera">
      {/* Visibile solo sugli schermi larghi: spiega il progetto a chi lo apre dal PC. */}
      <Presentazione demo={archivio.demo} onDemo={archivio.avviaDemo} />

      <div className="telefono">
        <div className="app" ref={scorrimento}>
          <FornitoreGuida>
            {archivio.demo && (
              <div className="striscia-demo" role="status">
                <span>Stai guardando dati di esempio</span>
                <button onClick={archivio.esciDemo}>Esci</button>
              </div>
            )}
            <main className="contenuto">
              {pagina === 'oggi' && <Oggi archivio={archivio} timer={timer} />}
              {pagina === 'scheda' && <Scheda />}
              {pagina === 'progressi' && <Progressi dati={archivio.dati} />}
              {pagina === 'altro' && <Altro archivio={archivio} onVaiAOggi={() => cambiaPagina('oggi')} />}
            </main>
            <TimerRecupero timer={timer} />
            <BarraSchede pagina={pagina} onCambia={cambiaPagina} />
          </FornitoreGuida>
        </div>
      </div>
    </div>
  )
}
