// La scheda di allenamento: 5 giorni di palestra, 1 di cardio, 1 di riposo.
// Ogni esercizio ha un intervallo di ripetizioni (repMin–repMax) e l'incremento
// di carico da usare quando l'intervallo è completato in tutte le serie.

export const SCHEDA = [
  {
    id: 'g1',
    nome: 'Petto e schiena',
    sottotitolo: 'Pesante',
    esercizi: [
      { id: 'panca-inclinata-manubri', nome: 'Panca inclinata manubri 30°', serie: 4, repMin: 6, repMax: 8, recupero: 150, incremento: 2, pesante: true, nota: 'Il kg è quello di un manubrio' },
      { id: 'panca-piana', nome: 'Panca piana bilanciere', serie: 3, repMin: 5, repMax: 5, recupero: 180, incremento: 2.5, pesante: true, nota: 'Kg totali, bilanciere compreso' },
      { id: 'trazioni', nome: 'Trazioni alla sbarra', serie: 4, repMin: 6, repMax: 10, recupero: 150, incremento: 2.5, pesante: true, alternativa: 'Lat machine, se fai meno di 6 trazioni', nota: 'Kg = zavorra aggiunta, 0 a corpo libero' },
      { id: 't-bar', nome: 'Rematore T-bar', serie: 3, repMin: 8, repMax: 10, recupero: 120, incremento: 2.5, pesante: true },
      { id: 'alzate-laterali', nome: 'Alzate laterali manubri', serie: 4, repMin: 12, repMax: 15, recupero: 75, incremento: 1 },
      { id: 'dip', nome: 'Dip alle parallele', serie: 3, repMin: 8, repMax: 12, recupero: 120, incremento: 2.5, nota: 'Kg = zavorra aggiunta, 0 a corpo libero' },
      { id: 'ginocchia-parallele', nome: 'Sollevamento ginocchia alle parallele', serie: 3, repMin: 10, repMax: 15, recupero: 60, incremento: 2.5, nota: 	'Kg = manubrio tra i piedi, 0 a corpo libero' },
    ],
  },
  {
    id: 'g2',
    nome: 'Gambe',
    sottotitolo: 'Quadricipiti',
    esercizi: [
      { id: 'hack-squat', nome: 'Hack squat o pendolo', serie: 4, repMin: 8, repMax: 10, recupero: 150, incremento: 5, pesante: true, nota: 'Discesa lenta, 3 secondi' },
      { id: 'pressa', nome: 'Pressa', serie: 3, repMin: 10, repMax: 12, recupero: 120, incremento: 5 },
      { id: 'leg-extension', nome: 'Leg extension', serie: 3, repMin: 12, repMax: 15, recupero: 75, incremento: 2.5, nota: 'Carico moderato, niente scatti. Se il ginocchio dà fastidio, toglila' },
      { id: 'leg-curl', nome: 'Leg curl sdraiato', serie: 3, repMin: 10, repMax: 12, recupero: 90, incremento: 2.5 },
      { id: 'adduttori', nome: 'Adduttori', serie: 2, repMin: 12, repMax: 15, recupero: 60, incremento: 5 },
      { id: 'polpacci-piedi', nome: 'Polpacci in piedi', serie: 4, repMin: 10, repMax: 12, recupero: 60, incremento: 5, nota: 'Pausa di un secondo in basso' },
    ],
  },
  {
    id: 'g3',
    nome: 'Spalle e braccia',
    sottotitolo: 'Priorità spalle',
    esercizi: [
      { id: 'lento-manubri', nome: 'Lento avanti manubri seduto', serie: 4, repMin: 8, repMax: 10, recupero: 150, incremento: 2, pesante: true, alternativa: 'Shoulder press alla macchina', nota: 'Il kg è quello di un manubrio' },
      { id: 'alzate-laterali', nome: 'Alzate laterali manubri', serie: 4, repMin: 12, repMax: 15, recupero: 75, incremento: 1 },
      { id: 'reverse-fly', nome: 'Reverse fly alla pec deck', serie: 3, repMin: 12, repMax: 15, recupero: 75, incremento: 2.5 },
      { id: 'curl-bilanciere', nome: 'Curl con bilanciere', serie: 3, repMin: 8, repMax: 10, recupero: 90, incremento: 2.5 },
      { id: 'panca-scott', nome: 'Panca Scott', serie: 3, repMin: 10, repMax: 12, recupero: 75, incremento: 2.5 },
      { id: 'estensioni-testa', nome: 'Estensioni sopra la testa, un manubrio', serie: 3, repMin: 10, repMax: 12, recupero: 75, incremento: 2 },
      { id:'crunch-macchina', nome: 'Crunch alla macchina', serie: 3, repMin: 10, repMax: 15, recupero: 60, incremento: 5 },
    ],
  },
  {
    id: 'g4',
    nome: 'Schiena e petto',
    sottotitolo: 'Volume',
    esercizi: [
      { id: 'lat-machine', nome: 'Lat machine presa larga', serie: 4, repMin: 8, repMax: 12, recupero: 120, incremento: 2.5, pesante: true },
      { id: 'rematore-macchina', nome: 'Rematore seduto alla macchina, un braccio', serie: 3, repMin: 10, repMax: 12, recupero: 90, incremento: 2.5, nota: 'Il kg è quello di un braccio' },
      { id: 'chest-press-inclinata', nome: 'Chest press inclinata guidata', serie: 3, repMin: 8, repMax: 10, recupero: 120, incremento: 2.5 },
      { id: 'pec-deck', nome: 'Pec deck', serie: 3, repMin: 12, repMax: 15, recupero: 75, incremento: 2.5 },
      { id: 'alzate-laterali', nome: 'Alzate laterali manubri', serie: 3, repMin: 15, repMax: 20, recupero: 60, incremento: 1 },
      { id: 'curl-inclinato', nome: 'Curl manubri su panca inclinata', serie: 3, repMin: 10, repMax: 12, recupero: 75, incremento: 1 },
    ],
  },
  {
    id: 'g5',
    nome: 'Gambe',
    sottotitolo: 'Femorali e glutei',
    esercizi: [
      { id: 'stacco-rumeno', nome: 'Stacco rumeno con manubri', serie: 4, repMin: 8, repMax: 10, recupero: 150, incremento: 2, pesante: true, nota: 'Il kg è quello di un manubrio. Schiena dritta' },
      { id: 'bulgaro-smith', nome: 'Affondi bulgari al Smith', serie: 3, repMin: 8, repMax: 10, recupero: 120, incremento: 2.5, nota: 'Ripetizioni per gamba' },
      { id: 'leg-curl', nome: 'Leg curl sdraiato', serie: 3, repMin: 10, repMax: 12, recupero: 90, incremento: 2.5 },
      { id: 'back-extension', nome: 'Back extension per i glutei', serie: 3, repMin: 12, repMax: 15, recupero: 75, incremento: 2.5, nota: 'Schiena alta arrotondata, spingi con i glutei' },
      { id: 'abduttori', nome: 'Abduttori', serie: 3, repMin: 15, repMax: 15, recupero: 60, incremento: 5 },
      { id: 'polpacci-seduto', nome: 'Polpacci da seduto', serie: 4, repMin: 12, repMax: 15, recupero: 60, incremento: 5 },
        { id: 'ginocchia-parallele', nome: 'Sollevamento ginocchia alle parallele', serie: 3, repMin: 10, repMax: 15, recupero: 60, incremento: 2.5, nota: 'Kg = manubrio tra i piedi, 0 a corpo libero' },
    ],
  },
]

// Giorno della settimana (0 = domenica, come in Date.getDay()) → cosa si fa.
export const SETTIMANA = {
  1: 'g1',
  2: 'g2',
  3: 'g3',
  4: 'cardio',
  5: 'g4',
  6: 'g5',
  0: 'riposo',
}

export const CARDIO = {
  id: 'cardio',
  nome: 'Cyclette',
  descrizione: '30–40 minuti a ritmo tranquillo. Devi riuscire a parlare mentre pedali.',
}

export function trovaGiorno(id) {
  return SCHEDA.find((g) => g.id === id) ?? null
}

// Tutti gli esercizi senza ripetizioni (le alzate laterali compaiono in tre giorni).
export function eserciziUnici() {
  const visti = new Map()
  for (const giorno of SCHEDA) {
    for (const es of giorno.esercizi) {
      if (!visti.has(es.id)) visti.set(es.id, es)
    }
  }
  return [...visti.values()]
}
