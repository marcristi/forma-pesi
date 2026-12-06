# Forma Pesi

**Prova l'app:** https://forma-pesi.netlify.app · **con dati di esempio:** https://forma-pesi.netlify.app/?demo

Web app installabile (PWA) per seguire una scheda di allenamento in palestra e registrare i carichi serie per serie. Ogni volta mostra cosa hai fatto l'ultima volta, calcola l'obiettivo di oggi con la doppia progressione e spiega come eseguire ogni esercizio.

<p>
  <img src="docs/oggi.webp" width="260" alt="Allenamento del giorno con le serie registrate">
  <img src="docs/guida.webp" width="260" alt="Guida all'esercizio con foto, esecuzione ed errori da evitare">
  <img src="docs/progressi.webp" width="260" alt="Grafico e storico dei carichi di un esercizio">
</p>

## Funzionalità

- **Scheda di 5 giorni** più un giorno di cardio, legata ai giorni della settimana; toccando un giorno si recupera un allenamento saltato
- **Registro delle serie** con valori suggeriti: un tocco sulla spunta conferma kg e ripetizioni
- **Progressione automatica:** quando tutte le serie arrivano al massimo dell'intervallo di ripetizioni, l'app propone l'aumento di carico
- **Guida agli esercizi:** foto della posizione iniziale e finale che si alternano, muscoli allenati, esecuzione corretta, errori da evitare, link a un video
- **Timer di recupero** che parte da solo dopo ogni serie
- **Progressi** per esercizio: grafico del carico e del massimale stimato (formula di Epley), storico completo
- **Dati di esempio:** otto settimane di allenamenti generati, per provare l'app senza toccare i dati veri
- **Versione per computer:** sugli schermi larghi l'app compare dentro un telefono, accanto a una presentazione del progetto
- Backup in JSON, funzionamento senza rete, installazione sulla schermata Home

<img src="docs/computer.webp" width="800" alt="L'app aperta da un computer, con la presentazione del progetto">

## Tecnologie

| Parte | Scelta |
| --- | --- |
| Interfaccia | React 19 con Vite |
| Dati | localStorage del browser, nessun server né account |
| Funzionamento offline | service worker scritto a mano |
| Grafici e icone | SVG, senza librerie |
| Test | Vitest: progressione, dati di esempio, completezza della guida |
| Pubblicazione | Netlify, a ogni push su `main` |

## Scelte principali

- **Nessun server.** I dati di un allenamento sono pochi e personali: tenerli sul telefono rende l'app veloce, utilizzabile senza rete e senza registrazione.
- **Doppia progressione.** Ogni esercizio ha un intervallo di ripetizioni (per esempio 8–10). Si aumenta il carico solo quando tutte le serie arrivano al massimo: è un criterio semplice da verificare e da spiegare.
- **Dati di esempio in memoria.** La demo non scrive nel localStorage, quindi non può mai sovrascrivere i dati veri.
- **Date in formato locale `AAAA-MM-GG`.** Evitano gli errori di fuso orario di `toISOString()` e si ordinano come testo.

## Struttura

```
src/
  dati/scheda.js           la scheda: giorni, esercizi, serie, ripetizioni, recuperi
  dati/guida.js            esecuzione, errori e muscoli di ogni esercizio
  lib/progressione.js      doppia progressione, storico, massimale stimato
  lib/archivio.js          salvataggio dei dati e modalità dimostrazione
  lib/demo.js              generatore dei dati di esempio
  lib/timer.js             timer di recupero
  lib/date.js              date in formato locale
  pagine/                  Oggi, Scheda, Progressi, Altro
  componenti/              card dell'esercizio, guida, grafico, timer, presentazione
public/
  esercizi/                foto degli esercizi (WebP)
  sw.js                    service worker
  manifest.webmanifest     nome, colori e icone dell'app installata
```

## Avvio in locale

```bash
npm install
npm run dev      # sviluppo
npm test         # test
npm run build    # versione da pubblicare, nella cartella dist
```

## Crediti

Le foto degli esercizi vengono da [Free Exercise DB](https://github.com/yuhonas/free-exercise-db), rilasciato nel pubblico dominio (Unlicense).

## Autore

Marco Pio Cristiano, realizzata insieme a Claude (Anthropic).
