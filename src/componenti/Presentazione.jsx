// Pannello di presentazione per chi apre l'app da un computer.
// Su telefono è nascosto dal CSS: lì l'app occupa tutto lo schermo.
export default function Presentazione({ demo, onDemo }) {
  return (
    <aside className="presentazione">
      <img className="presentazione-icona" src="/icona-v2-192.png" alt="" width="72" height="72" />
      <h1>Forma <span className="accento">Pesi</span></h1>
      <p className="presentazione-sotto">
        Scheda di allenamento e registro dei carichi, pensati per essere usati in palestra con una mano sola.
      </p>

      <ul className="presentazione-punti">
        <li><strong>Progressione automatica.</strong> Confronta ogni esercizio con l'ultima volta e dice quando aumentare il carico.</li>
        <li><strong>Guida agli esercizi.</strong> Foto del movimento, esecuzione corretta ed errori da evitare.</li>
        <li><strong>Progressi.</strong> Grafico del carico e del massimale stimato per ogni esercizio.</li>
        <li><strong>Funziona senza rete.</strong> Si installa sul telefono e i dati restano sul dispositivo.</li>
      </ul>

      {!demo && (
        <button className="primario presentazione-demo" onClick={onDemo}>
          Prova con dati di esempio
        </button>
      )}

      <p className="presentazione-tecnologie">React 19 · Vite · PWA · Vitest · Netlify</p>
      <p className="presentazione-link">
        <a href="https://github.com/marcristi/forma-pesi" target="_blank" rel="noreferrer">Codice su GitHub</a>
        <span aria-hidden="true">·</span>
        Progetto di Marco Pio Cristiano
      </p>
    </aside>
  )
}
