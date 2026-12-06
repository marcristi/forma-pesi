// Le date si salvano come testo "AAAA-MM-GG" nel fuso orario locale:
// così si ordinano bene e non si spostano di un giorno per colpa dell'UTC.

export function oggiISO(data = new Date()) {
  const a = data.getFullYear()
  const m = String(data.getMonth() + 1).padStart(2, '0')
  const g = String(data.getDate()).padStart(2, '0')
  return `${a}-${m}-${g}`
}

export function daISO(iso) {
  const [a, m, g] = iso.split('-').map(Number)
  return new Date(a, m - 1, g)
}

const GIORNI = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato']
const GIORNI_BREVI = ['D', 'L', 'M', 'M', 'G', 'V', 'S']
const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic']

export function nomeGiorno(indice) {
  return GIORNI[indice]
}

export function inizialeGiorno(indice) {
  return GIORNI_BREVI[indice]
}

export function dataBreve(iso) {
  const d = daISO(iso)
  return `${d.getDate()} ${MESI[d.getMonth()]}`
}

// I sette giorni della settimana corrente, da lunedì a domenica.
export function settimanaCorrente(oggi = new Date()) {
  const lunedi = new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate())
  const scarto = (lunedi.getDay() + 6) % 7
  lunedi.setDate(lunedi.getDate() - scarto)
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(lunedi)
    d.setDate(lunedi.getDate() + i)
    return d
  })
}
