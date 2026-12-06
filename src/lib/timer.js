import { useCallback, useEffect, useRef, useState } from 'react'

// Timer di recupero. Salva l'istante di fine e non un contatore:
// se il telefono rallenta o l'app va in secondo piano, il tempo resta giusto.
export function useTimer() {
  const [fine, setFine] = useState(null)
  const [durata, setDurata] = useState(0)
  const [adesso, setAdesso] = useState(Date.now())
  const [finito, setFinito] = useState(false)
  const audio = useRef(null)

  useEffect(() => {
    if (fine === null) return
    const id = setInterval(() => setAdesso(Date.now()), 250)
    return () => clearInterval(id)
  }, [fine])

  const rimanenti = fine === null ? 0 : Math.max(0, Math.ceil((fine - adesso) / 1000))

  useEffect(() => {
    if (fine !== null && adesso >= fine) {
      setFine(null)
      setFinito(true)
      avvisa(audio.current)
    }
  }, [adesso, fine])

  // Il messaggio "recupero finito" sparisce da solo dopo qualche secondo.
  useEffect(() => {
    if (!finito) return
    const id = setTimeout(() => setFinito(false), 6000)
    return () => clearTimeout(id)
  }, [finito])

  const avvia = useCallback((secondi) => {
    // Su iPhone l'audio si può attivare solo dentro un tocco dell'utente:
    // lo prepariamo qui, quando si spunta la serie.
    try {
      if (!audio.current) audio.current = new (window.AudioContext || window.webkitAudioContext)()
      audio.current.resume?.()
    } catch {
      audio.current = null
    }
    setFinito(false)
    setDurata(secondi)
    setAdesso(Date.now())
    setFine(Date.now() + secondi * 1000)
  }, [])

  const sposta = useCallback((secondi) => {
    setFine((f) => (f === null ? f : Math.max(Date.now() + 1000, f + secondi * 1000)))
    setDurata((d) => Math.max(1, d + secondi))
  }, [])

  const ferma = useCallback(() => {
    setFine(null)
    setFinito(false)
  }, [])

  return { attivo: fine !== null, finito, rimanenti, durata, avvia, sposta, ferma }
}

function avvisa(contesto) {
  navigator.vibrate?.([200, 100, 200])
  if (!contesto) return
  try {
    const t = contesto.currentTime
    ;[0, 0.18].forEach((ritardo) => {
      const osc = contesto.createOscillator()
      const vol = contesto.createGain()
      osc.frequency.value = 880
      vol.gain.setValueAtTime(0.0001, t + ritardo)
      vol.gain.exponentialRampToValueAtTime(0.3, t + ritardo + 0.02)
      vol.gain.exponentialRampToValueAtTime(0.0001, t + ritardo + 0.15)
      osc.connect(vol).connect(contesto.destination)
      osc.start(t + ritardo)
      osc.stop(t + ritardo + 0.16)
    })
  } catch {
    // Nessun suono: resta la vibrazione, dove il telefono la supporta.
  }
}

export function minutiSecondi(secondi) {
  const m = Math.floor(secondi / 60)
  const s = String(secondi % 60).padStart(2, '0')
  return `${m}:${s}`
}
