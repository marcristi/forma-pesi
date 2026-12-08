// Guida agli esercizi: muscoli, esecuzione corretta ed errori da evitare.
// Le foto (posizione iniziale e finale) stanno in public/esercizi/<id>-0.webp e <id>-1.webp
// e vengono da Free Exercise DB, una raccolta di pubblico dominio.

export const GUIDA = {
  'panca-inclinata-manubri': {
    muscoli: ['Petto alto', 'Spalle anteriori', 'Tricipiti'],
    esecuzione: [
      'Schienale a 30°: più inclinato lavorano soprattutto le spalle.',
      'Scapole strette e basse, piedi ben piantati a terra.',
      'Scendi controllando finché i manubri arrivano all\'altezza del petto, con i gomiti a circa 45° dal busto.',
      'Spingi verso l\'alto e leggermente verso l\'interno, senza far sbattere i manubri.',
    ],
    errori: [
      'Gomiti aperti a 90°: sovraccaricano la spalla.',
      'Staccare il bacino dalla panca per spingere di più.',
      'Fermarsi a metà discesa per alzare più peso.',
    ],
  },
  'panca-piana': {
    muscoli: ['Petto', 'Spalle anteriori', 'Tricipiti'],
    esecuzione: [
      'Occhi sotto il bilanciere, scapole strette e spinte verso il basso, leggero arco lombare.',
      'Presa poco più larga delle spalle, polsi dritti sopra i gomiti.',
      'Scendi controllato fino a toccare la parte bassa del petto.',
      'Spingi in alto e un po\' indietro, verso il viso, mantenendo le scapole ferme.',
    ],
    errori: [
      'Far rimbalzare il bilanciere sul petto.',
      'Staccare i glutei dalla panca.',
      'Allenarsi pesante senza qualcuno che ti assista o senza i fermi di sicurezza.',
    ],
  },
  trazioni: {
    muscoli: ['Dorsali', 'Bicipiti', 'Parte alta della schiena'],
    esecuzione: [
      'Presa prona poco più larga delle spalle, braccia distese.',
      'Prima abbassa le spalle, lontano dalle orecchie, poi tira.',
      'Porta il petto verso la sbarra pensando di spingere i gomiti verso i fianchi.',
      'Scendi controllato fino a distendere di nuovo le braccia.',
    ],
    errori: [
      'Dondolarsi o calciare con le gambe per salire.',
      'Fare mezze ripetizioni senza distendere le braccia.',
      'Allungare il collo per superare la sbarra con il mento.',
    ],
  },
  't-bar': {
    muscoli: ['Parte centrale della schiena', 'Dorsali', 'Deltoidi posteriori', 'Bicipiti'],
    esecuzione: [
      'Piega le anche con la schiena dritta, busto a circa 45°.',
      'Ginocchia leggermente piegate, core contratto.',
      'Tira la maniglia verso l\'ombelico stringendo le scapole.',
      'Scendi lentamente fino a distendere le braccia.',
    ],
    errori: [
      'Schiena arrotondata: è il rischio maggiore per la zona lombare.',
      'Raddrizzare il busto a ogni ripetizione per aiutarsi con lo slancio.',
    ],
  },
  'alzate-laterali': {
    muscoli: ['Deltoide laterale'],
    esecuzione: [
      'In piedi, busto leggermente inclinato in avanti, gomiti appena piegati.',
      'Alza le braccia di lato finché arrivano all\'altezza delle spalle.',
      'Guida il movimento con i gomiti, non con le mani.',
      'Scendi in 2–3 secondi, senza lasciar cadere il peso.',
    ],
    errori: [
      'Usare un carico troppo pesante e aiutarsi con il corpo: qui conta la tecnica, non i kg.',
      'Alzare le spalle verso le orecchie: lavora il trapezio invece della spalla.',
      'Salire oltre l\'altezza delle spalle.',
    ],
  },
  dip: {
    muscoli: ['Petto basso', 'Tricipiti', 'Spalle anteriori'],
    esecuzione: [
      'Parti a braccia distese, busto leggermente inclinato in avanti.',
      'Scendi finché le braccia sono a 90° o poco meno.',
      'Spingi in alto senza bloccare di colpo i gomiti.',
    ],
    errori: [
      'Scendere troppo in basso: è il modo più facile per farsi male alla spalla.',
      'Lasciarsi cadere e rimbalzare.',
      'Spalle che salgono verso le orecchie.',
    ],
  },
  'hack-squat': {
    muscoli: ['Quadricipiti', 'Glutei'],
    esecuzione: [
      'Schiena e testa appoggiate allo schienale, piedi alla larghezza delle spalle.',
      'Scendi in 3 secondi fino a circa 90° di ginocchio, o più giù se non senti fastidio.',
      'Le ginocchia seguono la direzione delle punte dei piedi.',
      'Spingi con tutto il piede, senza bloccare di scatto le ginocchia in alto.',
    ],
    errori: [
      'Ginocchia che cedono verso l\'interno in salita.',
      'Talloni che si staccano dalla pedana.',
      'Scendere di colpo e rimbalzare in basso: con il crociato è da evitare.',
    ],
  },
  pressa: {
    muscoli: ['Quadricipiti', 'Glutei', 'Femorali'],
    esecuzione: [
      'Schiena e bacino ben appoggiati, piedi al centro della pedana alla larghezza delle spalle.',
      'Scendi controllato finché il bacino resta attaccato allo schienale.',
      'Spingi con talloni e pianta del piede, ginocchia in linea con le punte.',
    ],
    errori: [
      'Scendere così tanto da staccare il bacino: carica la zona lombare.',
      'Bloccare le ginocchia a gamba completamente tesa.',
      'Spingere con le mani sulle ginocchia.',
    ],
  },
  'leg-extension': {
    muscoli: ['Quadricipiti'],
    esecuzione: [
      'Regola lo schienale in modo che il ginocchio sia allineato all\'asse della macchina.',
      'Il rullo appoggia sopra la caviglia.',
      'Distendi le gambe in modo controllato e tieni un attimo in alto.',
      'Scendi in 2–3 secondi.',
    ],
    errori: [
      'Calciare il peso con lo slancio.',
      'Carichi pesanti: con il crociato tieni un carico moderato e smetti se senti fastidio.',
    ],
  },
  'leg-curl': {
    muscoli: ['Femorali'],
    esecuzione: [
      'Sdraiati con le ginocchia appena oltre il bordo della panca e il rullo sopra i talloni.',
      'Bacino premuto contro la panca.',
      'Porta i talloni verso i glutei, poi scendi lentamente.',
    ],
    errori: [
      'Sollevare il bacino per aiutarsi.',
      'Lasciar ricadere il peso: la discesa lavora quanto la salita.',
    ],
  },
  adduttori: {
    muscoli: ['Adduttori, interno coscia'],
    esecuzione: [
      'Schiena appoggiata, cuscinetti all\'interno delle ginocchia.',
      'Chiudi le gambe con un movimento controllato.',
      'Riapri lentamente, fin dove senti un allungamento comodo.',
    ],
    errori: [
      'Aprire troppo all\'inizio, quando il muscolo è ancora freddo.',
      'Fare il movimento a scatti.',
    ],
  },
  'polpacci-piedi': {
    muscoli: ['Polpacci, soprattutto il gastrocnemio'],
    esecuzione: [
      'Avampiede sul bordo della pedana, ginocchia distese ma non bloccate.',
      'Scendi il più possibile e resta fermo un secondo in basso.',
      'Sali in punta di piedi più in alto che puoi.',
    ],
    errori: [
      'Ripetizioni veloci e corte, con il rimbalzo del tendine.',
      'Piegare le ginocchia per spingere.',
    ],
  },
  'lento-manubri': {
    muscoli: ['Spalle', 'Tricipiti'],
    esecuzione: [
      'Seduto con lo schienale quasi verticale, manubri all\'altezza delle orecchie.',
      'Gomiti leggermente in avanti rispetto al busto, non del tutto di lato.',
      'Spingi in alto fino a braccia quasi distese.',
      'Scendi controllato fino all\'altezza delle orecchie.',
    ],
    errori: [
      'Inarcare molto la schiena per spingere.',
      'Far sbattere i manubri in alto.',
      'Fermarsi troppo in alto in discesa e accorciare il movimento.',
    ],
  },
  'reverse-fly': {
    muscoli: ['Deltoidi posteriori', 'Parte alta della schiena'],
    esecuzione: [
      'Siediti rivolto verso lo schienale, con il petto appoggiato.',
      'Maniglie all\'altezza delle spalle, gomiti appena piegati.',
      'Apri le braccia all\'indietro finché sono in linea con il busto.',
      'Torna lentamente.',
    ],
    errori: [
      'Stringere forte le scapole: così lavora il centro della schiena invece della spalla.',
      'Usare troppo peso e strattonare.',
    ],
  },
  'curl-bilanciere': {
    muscoli: ['Bicipiti', 'Avambracci'],
    esecuzione: [
      'In piedi, presa supina alla larghezza delle spalle.',
      'Gomiti fermi accanto ai fianchi.',
      'Porta il bilanciere verso le spalle, poi scendi in 2 secondi fino a braccia distese.',
    ],
    errori: [
      'Dondolare con la schiena per far salire il peso.',
      'Portare i gomiti in avanti in salita.',
    ],
  },
  'panca-scott': {
    muscoli: ['Bicipiti'],
    esecuzione: [
      'Ascelle appoggiate al bordo del cuscino, braccia distese sul cuscino.',
      'Porta il bilanciere verso le spalle senza staccare i gomiti.',
      'Scendi lentamente fino a braccio quasi disteso.',
    ],
    errori: [
      'Lasciar cadere il peso in basso: è il punto in cui il tendine è più esposto.',
      'Alzare i gomiti dal cuscino.',
    ],
  },
  'estensioni-testa': {
    muscoli: ['Tricipiti, soprattutto il capo lungo'],
    esecuzione: [
      'Seduto con la schiena appoggiata, il manubrio tenuto a due mani sopra la testa.',
      'Gomiti stretti e rivolti in avanti.',
      'Scendi dietro la testa finché senti l\'allungamento, poi distendi le braccia.',
    ],
    errori: [
      'Gomiti che si aprono verso l\'esterno.',
      'Inarcare la schiena per spingere.',
    ],
  },
  'lat-machine': {
    muscoli: ['Dorsali', 'Bicipiti', 'Parte alta della schiena'],
    esecuzione: [
      'Cosce bloccate sotto i cuscinetti, presa larga e prona.',
      'Busto leggermente inclinato all\'indietro, petto in fuori.',
      'Porta la barra alla parte alta del petto spingendo i gomiti verso il basso.',
      'Risali controllato fino a braccia distese.',
    ],
    errori: [
      'Tirare la barra dietro la nuca.',
      'Dondolare con il busto per far scendere il peso.',
    ],
  },
  'rematore-macchina': {
    muscoli: ['Dorsali', 'Parte centrale della schiena', 'Bicipiti'],
    esecuzione: [
      'Petto appoggiato al cuscino, un braccio alla volta.',
      'Tira la maniglia verso il fianco, con il gomito vicino al corpo.',
      'Stringi la scapola alla fine, poi torna lentamente allungando la schiena.',
    ],
    errori: [
      'Ruotare il busto per aiutarsi.',
      'Staccare il petto dal cuscino.',
    ],
  },
  'chest-press-inclinata': {
    muscoli: ['Petto alto', 'Spalle anteriori', 'Tricipiti'],
    esecuzione: [
      'Regola il sedile in modo che le maniglie siano all\'altezza della parte alta del petto.',
      'Scapole appoggiate e strette.',
      'Spingi fino a braccia quasi distese, poi torna lentamente.',
    ],
    errori: [
      'Sedile troppo basso: lavora soprattutto la spalla.',
      'Staccare la schiena dallo schienale.',
    ],
  },
  'pec-deck': {
    muscoli: ['Petto'],
    esecuzione: [
      'Schiena appoggiata, maniglie all\'altezza del petto, gomiti appena piegati.',
      'Chiudi le braccia davanti a te come per abbracciare un albero.',
      'Torna lentamente fino a sentire il petto che si allunga.',
    ],
    errori: [
      'Aprire troppo indietro: sovraccarica la spalla.',
      'Spingere con le mani invece di chiudere con le braccia.',
    ],
  },
  'curl-inclinato': {
    muscoli: ['Bicipiti, soprattutto il capo lungo'],
    esecuzione: [
      'Panca a 45–60°, braccia che pendono dietro la linea del busto.',
      'Porta i manubri verso le spalle senza muovere i gomiti in avanti.',
      'Scendi lentamente fino a braccio disteso.',
    ],
    errori: [
      'Staccare la schiena dallo schienale.',
      'Ruotare le spalle in avanti a ogni ripetizione.',
    ],
  },
  'stacco-rumeno': {
    muscoli: ['Femorali', 'Glutei', 'Zona lombare'],
    esecuzione: [
      'In piedi, manubri davanti alle cosce, ginocchia appena piegate e ferme.',
      'Spingi il bacino indietro e scendi tenendo i manubri vicini alle gambe.',
      'Fermati quando senti tirare i femorali, di solito a metà tibia.',
      'Risali spingendo il bacino in avanti e stringendo i glutei.',
    ],
    errori: [
      'Arrotondare la schiena: deve restare dritta per tutto il movimento.',
      'Piegare le ginocchia come in uno squat.',
      'Scendere più in basso di quanto ti permettano i femorali.',
    ],
  },
  'bulgaro-smith': {
    muscoli: ['Quadricipiti', 'Glutei'],
    esecuzione: [
      'Bilanciere dello Smith sulle spalle, collo del piede dietro appoggiato su una panca.',
      'Piede davanti abbastanza avanti: in basso il ginocchio resta sopra la caviglia o poco oltre.',
      'Scendi in verticale e controllato, poi spingi con il tallone della gamba davanti.',
      'Finisci tutte le ripetizioni con una gamba, poi cambia.',
    ],
    errori: [
      'Ginocchio davanti che cede verso l\'interno: con il crociato è l\'errore da evitare di più.',
      'Spingere con la gamba dietro.',
      'Scendere di scatto.',
    ],
  },
  'back-extension': {
    muscoli: ['Glutei', 'Femorali', 'Zona lombare'],
    esecuzione: [
      'Bordo del cuscino all\'altezza delle anche, così il bacino può piegarsi.',
      'Parte alta della schiena leggermente arrotondata, mento verso il petto.',
      'Risali spingendo con i glutei fino ad avere il corpo in linea, non oltre.',
    ],
    errori: [
      'Inarcare la schiena in alto oltre la linea del corpo.',
      'Fare il movimento con la zona lombare invece che con le anche.',
    ],
  },
  abduttori: {
    muscoli: ['Gluteo medio', 'Esterno coscia'],
    esecuzione: [
      'Schiena appoggiata, cuscinetti all\'esterno delle ginocchia.',
      'Apri le gambe in modo controllato e tieni un attimo.',
      'Chiudi lentamente senza far sbattere i pesi.',
    ],
    errori: [
      'Fare il movimento a scatti.',
      'Staccare il bacino dal sedile.',
    ],
  },
  'polpacci-seduto': {
    muscoli: ['Polpacci, soprattutto il soleo'],
    esecuzione: [
      'Avampiede sulla pedana, cuscinetto sopra le cosce vicino alle ginocchia.',
      'Scendi il più possibile e resta un secondo in basso.',
      'Spingi verso l\'alto e stringi in alto.',
    ],
    errori: [
      'Rimbalzare in basso.',
      'Ripetizioni troppo corte.',
    ],
  },
    'ginocchia-parallele': {
    muscoli: ['Addome, soprattutto la parte bassa', 'Flessori dell\'anca'],
    esecuzione: [
      'Avambracci appoggiati ai cuscinetti, schiena contro lo schienale, gambe distese.',
      'Porta le ginocchia verso il petto e arrotola il bacino in avanti alla fine del movimento.',
      'Scendi lentamente fino a gambe distese, senza dondolare.',
    ],
    errori: [
      'Alzare solo le ginocchia senza arrotolare il bacino: lavorano le anche, non l\'addome.',
      'Usare lo slancio delle gambe per risalire.',
    ],
  },
  'crunch-macchina': {
    muscoli: ['Addome'],
    esecuzione: [
      'Regola il sedile in modo che le maniglie o i cuscinetti stiano all\'altezza delle spalle.',
      'Arrotola il busto verso le ginocchia, come se volessi avvicinare lo sterno al bacino.',
      'Stringi l\'addome un secondo in basso, poi torna lentamente.',
    ],
    errori: [
      'Tirare con le braccia invece di chiudere con l\'addome.',
      'Piegarsi dalle anche con la schiena dritta: il movimento parte dall\'arrotolamento della colonna.',
      'Carico così pesante da non riuscire a controllare la risalita.',
    ],
  },

}

export function immaginiEsercizio(id) {
  return [`/esercizi/${id}-0.webp`, `/esercizi/${id}-1.webp`]
}
