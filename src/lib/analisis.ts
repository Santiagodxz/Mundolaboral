/**
 * Revisión automática de respuestas abiertas.
 * Busca señales en el texto (cifras, acciones propias, muletillas…). No entiende el contenido
 * ni califica: por eso la interfaz muestra señales encontradas y nunca una nota.
 */
export interface Senal {
  id: string
  ok: boolean
  texto: string
}

export interface Analisis {
  palabras: number
  senales: Senal[]
  /** Repregunta que haría un entrevistador según lo que falta. */
  repregunta?: string
}

interface Opciones {
  ingles?: boolean
  /** Pide una historia: se buscan cifra, acción propia, situación y resultado. */
  experiencia?: boolean
  /** Ronda final: se espera que la persona haga preguntas. */
  preguntar?: boolean
}

const contar = (texto: string, patron: RegExp) => (texto.match(patron) ?? []).length

const normalizar = (t: string) => ` ${t.toLowerCase().replace(/\s+/g, ' ')} `

const B = '(?<![\\p{L}])'
const E = '(?![\\p{L}])'
const re = (cuerpo: string) => new RegExp(`${B}(?:${cuerpo})${E}`, 'giu')

const ES = {
  cifra: re('\\d[\\d.,]*|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|doce|quince|veinte|treinta|cuarenta|cincuenta|cien|mil|mitad|doble'),
  accion: re(
    'hice|propuse|logré|busqué|puse|di|fui|pedí|tuve|vi|supe|dije|conseguí|resolví|aprendí|escribí|vendí|[\\p{L}]{3,}é|yo [\\p{L}]+(?:aba|ía)',
  ),
  noAccion: re('qué|también|después|porqué|café|comité|bebé|aunqué|estaré|seré|podré|haré|tendré|[\\p{L}]{2,}aré|[\\p{L}]{2,}eré|[\\p{L}]{2,}iré'),
  grupo: re('[\\p{L}]{2,}(?:amos|imos)'),
  muletilla: re('o sea|como que|digamos|básicamente|la verdad|de pronto|pues|ehh?|mmm|este que|tipo así|cierto|sí me entiende|y ya'),
  cliche: re('perfeccionista|proactiv[oa]|ganas de salir adelante|doy el 110|me adapto a todo|trabajo bajo presión|deseos de superación|lo que ustedes (?:me )?(?:ofrezcan|digan|consideren)'),
  queja: re('mi jefe era|mi jefa era|pésim[oa]|explotaban|odiaba|insoportable|incompetente|mala gente'),
  situacion: re('cuando|en (?:el|la|mi|un|una|los|las) [\\p{L}]+|durante|semestre|había|teníamos|éramos|íbamos|estaba|una vez|el año pasado|me pidieron|mi jef[ea]|un compañero|una compañera'),
  pasos: re('primero|luego|después|entonces|si|porque|para que|antes de|así que|le digo|reviso|puedo'),
  resultado: re('al final|logramos|logré|como resultado|gracias a eso|desde entonces|bajó|bajaron|subió|subieron|pasó de|pasamos de|entregamos|entregué|terminamos|quedó|resultó|aprobó|aprobaron|no volv(?:ió|í)|se redujo|aumentó|a la semana|desde es[ea] [\\p{L}]+|cerré|cerramos|estábamos al día|siguieron|abrieron|las gracias|durante [\\p{L}]+ meses|seguimos|la usan|lo usan'),
}

const EN = {
  cifra: re('\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|hundred|half'),
  accion: re("I [\\p{L}']+ed|I (?:made|built|taught|led|found|wrote|sold|got|did|went|learned|called|solved|helped)"),
  grupo: re('we [\\p{L}]+'),
  muletilla: re('like|you know|basically|kind of|sort of|umm?|uhh?|ehh?'),
  cliche: re('perfectionist|hard worker|team player|give 110|think outside the box'),
  queja: re('my boss was|terrible|hated|awful'),
  situacion: re('when|during|last year|in my|at school|at work|there was|we had'),
  pasos: re('first|then|next|if|so'),
  resultado: re('in the end|as a result|finally|since then|we delivered|we finished|reduced|increased|improved|got|now'),
}

export function analizar(texto: string, { ingles = false, experiencia = false, preguntar = false }: Opciones = {}): Analisis {
  const t = normalizar(texto)
  const palabras = texto.trim() ? texto.trim().split(/\s+/).length : 0
  if (palabras === 0) return { palabras, senales: [] }

  const D = ingles ? EN : ES
  const cifras = contar(t, D.cifra)
  const acciones = Math.max(0, contar(t, D.accion) - (ingles ? 0 : contar(t, ES.noAccion)))
  const grupo = contar(t, D.grupo)
  const muletillas = [...new Set((t.match(D.muletilla) ?? []).map((m) => m.trim()))]
  const cuantasMuletillas = contar(t, D.muletilla)
  const cliches = [...new Set((t.match(D.cliche) ?? []).map((m) => m.trim()))]
  const quejas = contar(t, D.queja) > 0

  const senales: Senal[] = []
  const agregar = (id: string, ok: boolean, bien: string, mejorar: string) =>
    senales.push({ id, ok, texto: ok ? bien : mejorar })

  const largo = palabras < (experiencia ? 25 : 14) ? 'corta' : palabras > 230 ? 'larga' : 'bien'
  agregar(
    'largo',
    largo === 'bien',
    `Buena extensión: ${palabras} palabras, más o menos ${segundosHablados(palabras)} hablando.`,
    largo === 'corta'
      ? `Es corta: ${palabras} palabras. Agrega un ejemplo o un detalle.`
      : `Es larga: ${palabras} palabras, más de ${segundosHablados(palabras)} hablando. Recorta el contexto.`,
  )
  if (experiencia) {
    agregar('situacion', contar(t, D.situacion) > 0, 'Ubicas la situación.', 'Falta ubicar la historia: dónde y cuándo pasó.')
    agregar(
      'accion',
      acciones > 0 && acciones >= grupo,
      'Se entiende qué hiciste tú.',
      grupo > acciones ? 'Hablas más del grupo que de ti. Di qué parte hiciste tú.' : 'No veo acciones tuyas. Usa verbos como organicé, propuse, llamé.',
    )
    agregar('resultado', contar(t, D.resultado) > 0, 'Cuentas en qué terminó.', 'Falta el resultado: qué cambió después.')
    agregar('cifra', cifras > 0, 'Incluyes un dato concreto.', 'No hay ninguna cifra. ¿Cuántos, cuánto tiempo, cada cuánto?')
  } else if (preguntar) {
    agregar('pregunta', texto.includes('?'), 'Llevas al menos una pregunta.', 'No haces ninguna pregunta. Lleva dos o tres escritas.')
  } else {
    const concreto = cifras + acciones + contar(t, D.situacion) + contar(t, D.pasos) > 0 || texto.includes('?')
    agregar('concreto', concreto, 'Das razones, pasos o un ejemplo.', 'Suena general. Agrega un ejemplo tuyo, una cifra o una razón.')
  }
  if (cuantasMuletillas >= 2)
    agregar('muletillas', false, '', `Muletillas que se repiten: ${muletillas.slice(0, 3).map((m) => `“${m}”`).join(', ')}.`)
  if (cliches.length) agregar('cliche', false, '', `“${cliches[0]}” es una frase que oyen todo el día. Cámbiala por un hecho.`)
  if (quejas) agregar('queja', false, '', 'Hay una crítica a otra persona. Cuenta el hecho sin calificarla.')

  const falta = (id: string) => senales.some((s) => s.id === id && !s.ok)
  let repregunta: string | undefined
  if (largo === 'corta') repregunta = ingles ? 'Can you tell me a bit more about that?' : '¿Me puedes contar un poco más?'
  else if (falta('concreto')) repregunta = ingles ? 'Could you give me an example?' : '¿Me das un ejemplo?'
  else if (falta('accion')) repregunta = ingles ? 'And what did you do, specifically?' : '¿Y tú qué hiciste exactamente?'
  else if (falta('resultado')) repregunta = ingles ? 'How did it end?' : '¿Y en qué terminó eso?'
  else if (falta('cifra')) repregunta = ingles ? 'Could you give me a number or an example?' : '¿Me das una cifra o un ejemplo de eso?'

  return { palabras, senales, repregunta }
}

/** A unas 130 palabras por minuto, ritmo tranquilo en español. */
export function segundosHablados(palabras: number) {
  const s = Math.max(10, Math.round((palabras / 130) * 6) * 10)
  if (s < 60) return `${s} segundos`
  const m = Math.floor(s / 60)
  const resto = s % 60
  return `${m} ${m === 1 ? 'minuto' : 'minutos'}${resto ? ` y ${resto} segundos` : ''}`
}
