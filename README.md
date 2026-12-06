# Forma Pesi

**Prova l'app:** https://forma-pesi.netlify.app
Web app installabile (PWA) per seguire una scheda di allenamento in palestra e registrare i carichi serie per serie. Ogni volta mostra cosa hai fatto l'ultima volta e calcola l'obiettivo di oggi con la doppia progressione.

## Funzionalità

- Scheda di 5 giorni più un giorno di cardio, legata ai giorni della settimana
- Registro di kg e ripetizioni per ogni serie, con valori suggeriti: un tocco sulla spunta conferma la serie
- Progressione automatica: quando tutte le serie arrivano al massimo dell'intervallo di ripetizioni, l'app propone l'aumento di carico
- Timer di recupero con vibrazione e suono
- Progressi per esercizio: grafico del carico e del massimale stimato (formula di Epley), storico completo
- Backup ed esportazione dei dati in JSON
- Funziona senza rete e si installa sulla schermata Home

## Tecnologie

| Parte | Scelta |
| --- | --- |
| Interfaccia | React 19 con Vite |
| Dati | localStorage del browser, nessun server |
| Funzionamento offline | service worker scritto a mano |
| Grafici | SVG, senza librerie |
| Test | Vitest sulla logica di progressione |
| Pubblicazione | Netlify |

## Struttura

```
src/
  dati/scheda.js           la scheda: giorni, esercizi, serie, ripetizioni, recuperi
  lib/progressione.js      doppia progressione, storico, massimale stimato
  lib/archivio.js          salvataggio dei dati nel localStorage
  lib/timer.js             timer di recupero
  lib/date.js              date in formato locale AAAA-MM-GG
  pagine/                  Oggi, Scheda, Progressi, Altro
  componenti/              card dell'esercizio, grafico, timer, barra in basso
public/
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

## Autore

Marco Pio Cristiano, realizzata insieme a Claude (Anthropic).
