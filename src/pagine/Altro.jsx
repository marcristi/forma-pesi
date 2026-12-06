import { useRef, useState } from 'react'
import { valida } from '../lib/archivio.js'
import { oggiISO } from '../lib/date.js'

export default function Altro({ archivio, onVaiAOggi }) {
  const fileRef = useRef(null)
  const [messaggio, setMessaggio] = useState('')
  const sessioni = Object.keys(archivio.dati.sessioni).length

  async function esporta() {
    const testo = JSON.stringify(archivio.dati, null, 2)
    const nome = `forma-pesi-${oggiISO()}.json`
    const file = new File([testo], nome, { type: 'application/json' })
    // Su iPhone il foglio di condivisione permette di salvare il file in File o inviarlo.
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'Backup Forma Pesi' })
        return
      } catch (e) {
        if (e.name === 'AbortError') return
      }
    }
    const url = URL.createObjectURL(file)
    const a = document.createElement('a')
    a.href = url
    a.download = nome
    a.click()
    URL.revokeObjectURL(url)
  }

  async function importa(evento) {
    const file = evento.target.files?.[0]
    evento.target.value = ''
    if (!file) return
    try {
      const nuovi = valida(JSON.parse(await file.text()))
      if (!nuovi) throw new Error('formato')
      const quante = Object.keys(nuovi.sessioni).length
      if (!window.confirm(`Il backup contiene ${quante} allenamenti. Sostituisce i dati attuali. Continuare?`)) return
      archivio.sostituisci(nuovi)
      setMessaggio(`Importati ${quante} allenamenti.`)
    } catch {
      setMessaggio('Il file non è un backup di Forma Pesi.')
    }
  }

  function cancella() {
    if (window.confirm('Cancellare tutti gli allenamenti salvati? Non si può annullare.')) {
      archivio.cancellaTutto()
      setMessaggio('Dati cancellati.')
    }
  }

  return (
    <div className="pagina">
      <header className="pagina-testa">
        <p className="sopratitolo">Dati e informazioni</p>
        <h1>Altro</h1>
      </header>

      <section className="card">
        <h2>Dati di esempio</h2>
        {archivio.demo ? (
          <>
            <p className="meta">Stai guardando otto settimane di allenamenti inventati. I tuoi dati veri sono al sicuro e tornano appena esci.</p>
            <button className="secondario" onClick={archivio.esciDemo}>Esci dai dati di esempio</button>
          </>
        ) : (
          <>
            <p className="meta">Riempie l'app con otto settimane di allenamenti inventati, per vedere progressi e grafici. I tuoi dati non vengono toccati.</p>
            <button
              className="secondario"
              onClick={() => {
                archivio.avviaDemo()
                onVaiAOggi()
              }}
            >
              Prova con dati di esempio
            </button>
          </>
        )}
      </section>

      {!archivio.demo && (
        <section className="card">
          <h2>I tuoi dati</h2>
          <p className="meta">
            {sessioni} allenamenti salvati solo su questo telefono. Se cancelli i dati del browser o disinstalli l'app, si perdono:
            fai un backup ogni tanto.
          </p>
          <div className="pulsanti">
            <button className="primario" onClick={esporta}>Esporta backup</button>
            <button className="secondario" onClick={() => fileRef.current?.click()}>Importa backup</button>
          </div>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importa} />
          {messaggio && <p className="avviso" role="status">{messaggio}</p>}
        </section>
      )}

      <section className="card">
        <h2>Installare l'app</h2>
        <p className="meta">Su iPhone apri il sito con Safari, tocca Condividi e poi "Aggiungi alla schermata Home".</p>
      </section>

      {!archivio.demo && (
        <section className="card pericolo">
          <h2>Zona pericolosa</h2>
          <button className="distruttivo" onClick={cancella}>Cancella tutti i dati</button>
        </section>
      )}

      <p className="firma">Forma Pesi · versione 1.2</p>
    </div>
  )
}
