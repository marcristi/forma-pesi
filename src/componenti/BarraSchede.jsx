import { IconaAltro, IconaOggi, IconaProgressi, IconaScheda } from './Icone.jsx'

const VOCI = [
  { id: 'oggi', etichetta: 'Oggi', Icona: IconaOggi },
  { id: 'scheda', etichetta: 'Scheda', Icona: IconaScheda },
  { id: 'progressi', etichetta: 'Progressi', Icona: IconaProgressi },
  { id: 'altro', etichetta: 'Altro', Icona: IconaAltro },
]

export default function BarraSchede({ pagina, onCambia }) {
  return (
    <nav className="barra-schede" aria-label="Navigazione">
      {VOCI.map(({ id, etichetta, Icona }) => (
        <button
          key={id}
          className={pagina === id ? 'attiva' : ''}
          aria-current={pagina === id ? 'page' : undefined}
          onClick={() => {
            onCambia(id)
            window.scrollTo({ top: 0 })
          }}
        >
          <Icona />
          <span>{etichetta}</span>
        </button>
      ))}
    </nav>
  )
}
