import { useState } from 'react'
import { useArchivio } from './lib/archivio.js'
import { useTimer } from './lib/timer.js'
import Oggi from './pagine/Oggi.jsx'
import Scheda from './pagine/Scheda.jsx'
import Progressi from './pagine/Progressi.jsx'
import Altro from './pagine/Altro.jsx'
import BarraSchede from './componenti/BarraSchede.jsx'
import TimerRecupero from './componenti/TimerRecupero.jsx'
import { FornitoreGuida } from './componenti/GuidaEsercizio.jsx'

export default function App() {
  const [pagina, setPagina] = useState('oggi')
  const archivio = useArchivio()
  const timer = useTimer()

  return (
    <div className="app">
      <FornitoreGuida>
        <main className="contenuto">
          {pagina === 'oggi' && <Oggi archivio={archivio} timer={timer} />}
          {pagina === 'scheda' && <Scheda />}
          {pagina === 'progressi' && <Progressi dati={archivio.dati} />}
          {pagina === 'altro' && <Altro archivio={archivio} />}
        </main>
        <TimerRecupero timer={timer} />
        <BarraSchede pagina={pagina} onCambia={setPagina} />
      </FornitoreGuida>
    </div>
  )
}
