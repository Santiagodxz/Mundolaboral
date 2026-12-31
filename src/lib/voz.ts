import { useCallback, useEffect, useRef, useState } from 'react'

export const puedeHablar = typeof window !== 'undefined' && 'speechSynthesis' in window

/** Lee la pregunta en voz alta con la voz del dispositivo, de preferencia colombiana o latina. */
export function leerEnVoz(texto: string, idioma: 'es-CO' | 'en-US') {
  if (!puedeHablar) return
  const voces = speechSynthesis.getVoices()
  const preferidas = idioma === 'es-CO' ? ['es-CO', 'es-MX', 'es-US', 'es-419', 'es'] : ['en-US', 'en']
  const voz = preferidas.map((p) => voces.find((v) => v.lang.replace('_', '-').startsWith(p))).find(Boolean)
  const frase = new SpeechSynthesisUtterance(texto)
  frase.lang = voz?.lang ?? idioma
  if (voz) frase.voice = voz
  frase.rate = 0.98
  speechSynthesis.cancel()
  speechSynthesis.speak(frase)
}

export const callar = () => {
  if (puedeHablar) speechSynthesis.cancel()
}

export const puedeGrabar =
  typeof window !== 'undefined' && 'MediaRecorder' in window && Boolean(navigator.mediaDevices?.getUserMedia)

export type EstadoGrabacion = 'lista' | 'pidiendo' | 'grabando' | 'grabada' | 'error'

/** Graba la voz solo en memoria. El audio nunca sale del dispositivo ni se guarda. */
export function usarGrabadora() {
  const [estado, setEstado] = useState<EstadoGrabacion>('lista')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const grabador = useRef<MediaRecorder | null>(null)
  const enlace = useRef('')
  const vigente = useRef(0)

  const soltar = useCallback(() => {
    vigente.current++
    const g = grabador.current
    grabador.current = null
    if (g) {
      g.ondataavailable = null
      g.onstop = null
      if (g.state !== 'inactive') g.stop()
      g.stream.getTracks().forEach((t) => t.stop())
    }
    if (enlace.current) URL.revokeObjectURL(enlace.current)
    enlace.current = ''
  }, [])

  useEffect(() => soltar, [soltar])

  const grabar = useCallback(async () => {
    soltar()
    setUrl('')
    setError('')
    setEstado('pidiendo')
    const turno = vigente.current
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (turno !== vigente.current) return stream.getTracks().forEach((t) => t.stop())
      const g = new MediaRecorder(stream)
      const partes: Blob[] = []
      g.ondataavailable = (e) => partes.push(e.data)
      g.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        enlace.current = URL.createObjectURL(new Blob(partes, { type: g.mimeType }))
        setUrl(enlace.current)
        setEstado('grabada')
      }
      grabador.current = g
      g.start()
      setEstado('grabando')
    } catch (e) {
      if (turno !== vigente.current) return
      setEstado('error')
      setError(
        e instanceof DOMException && e.name === 'NotAllowedError'
          ? 'El navegador no tiene permiso para usar el micrófono. Actívalo en el candado de la barra de direcciones o responde por escrito.'
          : 'No encontramos un micrófono disponible. Conéctalo o responde por escrito.',
      )
    }
  }, [soltar])

  const parar = useCallback(() => {
    if (grabador.current?.state === 'recording') grabador.current.stop()
  }, [])

  const reiniciar = useCallback(() => {
    soltar()
    setUrl('')
    setError('')
    setEstado('lista')
  }, [soltar])

  return { estado, url, error, grabar, parar, reiniciar }
}
