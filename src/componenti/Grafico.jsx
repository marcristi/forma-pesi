import { dataBreve } from '../lib/date.js'
import { formattaKg } from '../lib/progressione.js'

// Grafico a linea in SVG puro. Le coordinate vanno da 0 a L (larghezza) e da 0 a A (altezza):
// il viewBox lo adatta alla larghezza dello schermo.
const L = 320
const A = 150
const MARGINE = { su: 16, giu: 26, sx: 36, dx: 12 }

export default function Grafico({ punti, campo = 'kgMax' }) {
  if (punti.length < 2) {
    return <p className="grafico-vuoto">Servono almeno due allenamenti per vedere il grafico.</p>
  }

  const valori = punti.map((p) => p[campo])
  let min = Math.min(...valori)
  let max = Math.max(...valori)
  if (min === max) {
    min -= 5
    max += 5
  }
  const spazio = (max - min) * 0.1
  min -= spazio
  max += spazio

  const x = (i) => MARGINE.sx + (i / (punti.length - 1)) * (L - MARGINE.sx - MARGINE.dx)
  const y = (v) => MARGINE.su + (1 - (v - min) / (max - min)) * (A - MARGINE.su - MARGINE.giu)

  const linea = punti.map((p, i) => `${x(i)},${y(p[campo])}`).join(' ')
  const area = `${x(0)},${A - MARGINE.giu} ${linea} ${x(punti.length - 1)},${A - MARGINE.giu}`
  const ultimo = punti[punti.length - 1]

  return (
    <svg className="grafico" viewBox={`0 0 ${L} ${A}`} role="img" aria-label="Andamento del carico">
      <defs>
        <linearGradient id="sfumatura" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--accento)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accento)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[max - spazio, min + spazio].map((v) => (
        <g key={v}>
          <line x1={MARGINE.sx} x2={L - MARGINE.dx} y1={y(v)} y2={y(v)} className="griglia" />
          <text x={MARGINE.sx - 6} y={y(v) + 4} textAnchor="end" className="asse">{formattaKg(Math.round(v * 10) / 10)}</text>
        </g>
      ))}
      <polygon points={area} fill="url(#sfumatura)" />
      <polyline points={linea} className="linea" />
      {punti.map((p, i) => (
        <circle key={p.data} cx={x(i)} cy={y(p[campo])} r={i === punti.length - 1 ? 4 : 2.5} className="punto" />
      ))}
      <text x={x(0)} y={A - 6} className="asse">{dataBreve(punti[0].data)}</text>
      <text x={x(punti.length - 1)} y={A - 6} textAnchor="end" className="asse">{dataBreve(ultimo.data)}</text>
    </svg>
  )
}
