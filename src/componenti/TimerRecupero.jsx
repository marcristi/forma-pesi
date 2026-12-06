import { minutiSecondi } from '../lib/timer.js'
import { IconaChiudi } from './Icone.jsx'

export default function TimerRecupero({ timer }) {
  if (timer.finito) {
    return (
      <div className="timer finito" role="status" onClick={timer.ferma}>
        <strong>Recupero finito</strong>
        <span>Vai con la prossima serie</span>
      </div>
    )
  }
  if (!timer.attivo) return null

  const avanzamento = 1 - timer.rimanenti / timer.durata

  return (
    <div className="timer" role="timer" aria-live="off">
      <div className="timer-barra" style={{ transform: `scaleX(${avanzamento})` }} />
      <div className="timer-riga">
        <span className="timer-etichetta">Recupero</span>
        <span className="timer-tempo">{minutiSecondi(timer.rimanenti)}</span>
        <div className="timer-azioni">
          <button onClick={() => timer.sposta(-15)} aria-label="Togli 15 secondi">−15</button>
          <button onClick={() => timer.sposta(15)} aria-label="Aggiungi 15 secondi">+15</button>
          <button onClick={timer.ferma} aria-label="Ferma il recupero" className="icona"><IconaChiudi /></button>
        </div>
      </div>
    </div>
  )
}
