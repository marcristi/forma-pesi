// Service worker di Forma Pesi.
// Pagine: prima la rete, così gli aggiornamenti arrivano subito; senza rete, la copia salvata.
// File statici (JS, CSS, icone): prima la copia salvata, poi la rete. Vite mette un codice
// nel nome di ogni file, quindi un file nuovo ha sempre un nome nuovo.
const CACHE = 'forma-pesi-v2'

self.addEventListener('install', (evento) => {
  evento.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/', '/manifest.webmanifest'])))
  self.skipWaiting()
})

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys().then((nomi) => Promise.all(nomi.filter((n) => n !== CACHE).map((n) => caches.delete(n)))),
  )
  self.clients.claim()
})

self.addEventListener('fetch', (evento) => {
  const richiesta = evento.request
  if (richiesta.method !== 'GET' || new URL(richiesta.url).origin !== location.origin) return

  if (richiesta.mode === 'navigate') {
    evento.respondWith(
      fetch(richiesta)
        .then((risposta) => {
          const copia = risposta.clone()
          caches.open(CACHE).then((c) => c.put('/', copia))
          return risposta
        })
        .catch(() => caches.match('/')),
    )
    return
  }

  evento.respondWith(
    caches.match(richiesta).then(
      (salvata) =>
        salvata ||
        fetch(richiesta).then((risposta) => {
          if (risposta.ok) {
            const copia = risposta.clone()
            caches.open(CACHE).then((c) => c.put(richiesta, copia))
          }
          return risposta
        }),
    ),
  )
})
