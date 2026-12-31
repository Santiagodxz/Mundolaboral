import { Mic, Square, Volume2, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Revision } from '../componentes/Revision'
import { CARGOS, nombreCargo } from '../data/catalogos'
import { preguntaPorId } from '../data/preguntas'
import { actualizar, usarEstado } from '../lib/almacen'
import { analizar } from '../lib/analisis'
import { semillaNueva } from '../lib/azar'
import { armarEntrevista, DURACIONES, ENTREVISTADORES, type EntrevistadorId, pideHistoria } from '../lib/entrevista'
import { fechaCorta, hoy } from '../lib/fechas'
import { callar, leerEnVoz, puedeGrabar, puedeHablar, usarGrabadora } from '../lib/voz'
import type { CargoId, Pregunta, Simulacion, TurnoSimulado } from '../tipos'

interface Config {
  quien: EntrevistadorId
  cargo: CargoId
  cantidad: 4 | 8
  voz: boolean
}

const revisar = (p: Pregunta, texto: string) =>
  analizar(texto, { ingles: p.categoria === 'ingles', experiencia: pideHistoria(p), preguntar: p.id === 'p-preguntas-tuyas' })

export function Simulador() {
  const { perfil, simulaciones, turnos } = usarEstado()
  const [config, setConfig] = useState<Config>({ quien: 'talento', cargo: perfil.cargo, cantidad: 4, voz: puedeHablar })
  const [fase, setFase] = useState<'inicio' | 'sala' | 'entrevista' | 'informe'>('inicio')
  const [preguntas, setPreguntas] = useState<Pregunta[]>([])
  const [informe, setInforme] = useState<Simulacion | null>(null)

  useEffect(() => callar, [])
  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
  }, [fase])

  const entrevistador = ENTREVISTADORES.find((e) => e.id === config.quien)!

  if (fase === 'sala')
    return (
      <div className="sala">
        <p>Turno</p>
        <h1 tabIndex={-1}>{String(turnos + simulaciones.length + 1).padStart(3, '0')}</h1>
        <p className="sala-pase">
          {entrevistador.nombre} te espera.
          <br />
          Respira, siéntate cómodo y mira de frente.
        </p>
        <button className="boton-amarillo" onClick={() => setFase('entrevista')}>
          Pasar a la entrevista
        </button>
      </div>
    )

  if (fase === 'entrevista')
    return (
      <Entrevista
        {...{ config, preguntas, entrevistador }}
        alSalir={() => setFase('inicio')}
        alTerminar={(respuestas) => {
          const s: Simulacion = { id: String(Date.now()), fecha: hoy(), cargo: config.cargo, entrevistador: entrevistador.rol, turnos: respuestas }
          const contestadas = respuestas.filter((t) => t.respuesta || t.hablada).length
          // Una entrevista con todo saltado no cuenta como práctica.
          if (contestadas)
            actualizar((e) => ({
              ...e,
              simulaciones: [s, ...e.simulaciones].slice(0, 200),
              dias: { ...e.dias, [hoy()]: (e.dias[hoy()] ?? 0) + contestadas },
            }))
          setInforme(s)
          setFase('informe')
        }}
      />
    )

  if (fase === 'informe' && informe)
    return (
      <Informe
        simulacion={informe}
        acciones={
          <>
            <button className="boton" onClick={() => setFase('inicio')}>
              Hacer otra entrevista
            </button>
            <Link to="/historias" className="boton-2">
              Preparar mis historias
            </Link>
          </>
        }
      />
    )

  return (
    <div className="pagina">
      <header className="titulo">
        <h1 tabIndex={-1}>Simulador de entrevista</h1>
        <p>Responde una pregunta a la vez, por escrito o en voz alta. Si te falta un dato, te van a repreguntar, igual que en una entrevista real.</p>
      </header>

      <form
        className="sim-config"
        onSubmit={(e) => {
          e.preventDefault()
          setPreguntas(armarEntrevista(config.quien, config.cargo, config.cantidad, semillaNueva()))
          setFase('sala')
        }}
      >
        <fieldset>
          <legend>¿Quién te entrevista?</legend>
          <div className="escarapelas">
            {ENTREVISTADORES.map((e) => (
              <label key={e.id} className="escarapela">
                <input type="radio" name="quien" checked={config.quien === e.id} onChange={() => setConfig({ ...config, quien: e.id })} />
                <strong>{e.nombre}</strong>
                <span>{e.rol}</span>
                <span className="nota">{e.descripcion}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="formulario">
          <label className="casilla">
            <span>Cargo</span>
            <select value={config.cargo} disabled={config.quien === 'bilingue'} onChange={(e) => setConfig({ ...config, cargo: e.target.value as CargoId })}>
              {CARGOS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="casilla">
            <span>Duración</span>
            <select value={config.cantidad} onChange={(e) => setConfig({ ...config, cantidad: Number(e.target.value) as 4 | 8 })}>
              {DURACIONES.map((d) => (
                <option key={d.preguntas} value={d.preguntas}>
                  {config.quien === 'bilingue' && d.preguntas === 8 ? 'Completa: 5 preguntas' : `${d.nombre}: ${d.detalle}`}
                </option>
              ))}
            </select>
          </label>
          {puedeHablar && (
            <label className="casilla casilla-chulo">
              <span>Voz del entrevistador</span>
              <span className="interruptor">
                <input type="checkbox" checked={config.voz} onChange={(e) => setConfig({ ...config, voz: e.target.checked })} />
                Leer las preguntas en voz alta
              </span>
            </label>
          )}
        </div>
        <button className="boton boton-grande">Sacar turno</button>
      </form>

      {simulaciones.length > 0 && (
        <section>
          <h2>Entrevistas anteriores</h2>
          <div className="anteriores">
            {simulaciones.slice(0, 10).map((s) => (
              <details key={s.id}>
                <summary>
                  <span>{s.entrevistador}</span>
                  <span className="nota">
                    {nombreCargo(s.cargo)}, {s.turnos.length} preguntas, {fechaCorta(s.fecha)}
                  </span>
                </summary>
                <Respuestas simulacion={s} />
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

const reloj = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

function Entrevista({
  config,
  preguntas,
  entrevistador,
  alTerminar,
  alSalir,
}: {
  config: Config
  preguntas: Pregunta[]
  entrevistador: (typeof ENTREVISTADORES)[number]
  alTerminar: (t: TurnoSimulado[]) => void
  alSalir: () => void
}) {
  const [i, setI] = useState(0)
  const [turnos, setTurnos] = useState<TurnoSimulado[]>([])
  const [texto, setTexto] = useState('')
  const [modo, setModo] = useState<'escribir' | 'hablar'>('escribir')
  /** Respuesta a la pregunta principal mientras se contesta la repregunta. */
  const [previa, setPrevia] = useState<{ respuesta: string; repregunta: string } | null>(null)
  const [segundos, setSegundos] = useState(0)
  const inicio = useRef(Date.now())
  const titulo = useRef<HTMLHeadingElement>(null)
  const grabadora = usarGrabadora()

  const p = preguntas[i]
  const frase = previa ? previa.repregunta : p.texto

  useEffect(() => {
    if (config.voz) leerEnVoz(frase, entrevistador.idioma)
    titulo.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
    return callar
  }, [frase, config.voz, entrevistador.idioma])

  useEffect(() => {
    inicio.current = Date.now()
    setSegundos(0)
    const t = setInterval(() => setSegundos(Math.floor((Date.now() - inicio.current) / 1000)), 1000)
    return () => clearInterval(t)
  }, [i])

  const avanzar = (turno: TurnoSimulado) => {
    const todos = [...turnos, turno]
    grabadora.reiniciar()
    setTexto('')
    setPrevia(null)
    if (i + 1 === preguntas.length) return alTerminar(todos)
    setTurnos(todos)
    setI(i + 1)
  }

  const responder = () => {
    const respuesta = texto.trim()
    const base = { preguntaId: p.id, segundos, hablada: modo === 'hablar' }
    if (previa) return avanzar({ ...base, hablada: false, respuesta: previa.respuesta, repregunta: previa.repregunta, respuestaRepregunta: respuesta })
    if (modo === 'escribir') {
      const { repregunta } = revisar(p, respuesta)
      if (repregunta) {
        setPrevia({ respuesta, repregunta })
        setTexto('')
        return
      }
    }
    avanzar({ ...base, respuesta })
  }

  const hablando = modo === 'hablar' && !previa
  const lista = hablando ? grabadora.estado === 'grabada' : texto.trim().length > 0

  return (
    <div className="sesion">
      <div className="sesion-barra">
        <button className="boton-icono" onClick={alSalir} aria-label="Salir de la entrevista">
          <X size={24} aria-hidden />
        </button>
        <p className="sesion-texto">
          Pregunta {i + 1} de {preguntas.length}
        </p>
        <p className={`sim-reloj ${segundos > 120 ? 'reto-poco' : ''}`} role="timer" aria-label="Tiempo en esta pregunta">
          {reloj(segundos)}
        </p>
      </div>

      <div className="hoja">
        <div className="sim-pregunta">
          <p className="sim-quien">
            <strong>{entrevistador.nombre}</strong>, {entrevistador.rol}
          </p>
          {previa && <p className="sim-previa">{p.texto}</p>}
          <h1 ref={titulo} tabIndex={-1} lang={entrevistador.idioma}>
            {frase}
          </h1>
          {puedeHablar && (
            <button className="boton-texto" onClick={() => leerEnVoz(frase, entrevistador.idioma)}>
              <Volume2 size={20} aria-hidden /> Escuchar la pregunta
            </button>
          )}
        </div>

        {puedeGrabar && !previa && (
          <div className="pestanas" role="group" aria-label="Cómo quieres responder">
            <button aria-pressed={modo === 'escribir'} onClick={() => setModo('escribir')} disabled={grabadora.estado === 'grabando'}>
              Escribir
            </button>
            <button aria-pressed={modo === 'hablar'} onClick={() => setModo('hablar')}>
              Hablar
            </button>
          </div>
        )}

        {hablando ? (
          <Grabacion {...grabadora} />
        ) : (
          <label className="campo">
            <span>Tu respuesta</span>
            <textarea key={frase} rows={6} value={texto} lang={entrevistador.idioma} onChange={(e) => setTexto(e.target.value)} />
          </label>
        )}

        <div className="fila">
          <button className="boton" disabled={!lista} onClick={responder}>
            Responder
          </button>
          <button
            className="boton-texto"
            onClick={() =>
              avanzar({ preguntaId: p.id, segundos, hablada: false, respuesta: previa?.respuesta ?? '', repregunta: previa?.repregunta })
            }
          >
            Saltar pregunta
          </button>
        </div>
      </div>
    </div>
  )
}

function Grabacion({ estado, url, error, grabar, parar }: ReturnType<typeof usarGrabadora>) {
  return (
    <div className="grabacion">
      {estado === 'grabando' ? (
        <button className="boton-sello" onClick={parar}>
          <Square size={20} aria-hidden /> Terminar de grabar
        </button>
      ) : (
        <button className="boton-2" onClick={grabar} disabled={estado === 'pidiendo'}>
          <Mic size={20} aria-hidden /> {estado === 'grabada' ? 'Grabar otra vez' : 'Grabar mi respuesta'}
        </button>
      )}
      <p role="status">
        {estado === 'grabando' && 'Grabando. Habla como si estuvieras allá.'}
        {estado === 'pidiendo' && 'Esperando permiso para usar el micrófono…'}
        {estado === 'error' && error}
      </p>
      {estado === 'grabada' && (
        <>
          <audio controls src={url} aria-label="Tu respuesta grabada" />
          <ul className="escucha">
            <li>¿Contestaste lo que te preguntaron en la primera frase?</li>
            <li>¿Se entiende qué hiciste tú y en qué terminó?</li>
            <li>¿Repites “o sea”, “pues” o “ehh”?</li>
          </ul>
        </>
      )}
      <p className="nota">El audio se queda en tu dispositivo y se borra al pasar a la siguiente pregunta.</p>
    </div>
  )
}

function Informe({ simulacion, acciones }: { simulacion: Simulacion; acciones: React.ReactNode }) {
  const resumen = useMemo(() => {
    const faltas = new Map<string, number>()
    for (const t of simulacion.turnos) {
      const p = preguntaPorId(t.preguntaId)
      if (!p || !t.respuesta) continue
      for (const s of revisar(p, [t.respuesta, t.respuestaRepregunta].filter(Boolean).join(' ')).senales)
        if (!s.ok) faltas.set(s.id, (faltas.get(s.id) ?? 0) + 1)
    }
    return [...faltas].sort((a, b) => b[1] - a[1])[0]
  }, [simulacion])

  const CONSEJOS: Record<string, string> = {
    largo: 'Ajusta la extensión: entre uno y dos minutos por respuesta.',
    cifra: 'Agrega cifras: cuántas personas, cuánto tiempo o cuánto mejoró.',
    accion: 'Habla en primera persona: qué hiciste tú, no solo el grupo.',
    situacion: 'Ubica cada historia con una frase: dónde y cuándo pasó.',
    resultado: 'Cierra cada historia contando qué cambió.',
    concreto: 'Apoya tus opiniones con un ejemplo propio.',
    pregunta: 'Lleva dos o tres preguntas escritas para el cierre.',
    muletillas: 'Reemplaza las muletillas por una pausa corta.',
    cliche: 'Cambia las frases hechas por un hecho que las demuestre.',
    queja: 'Cuenta los problemas anteriores sin calificar a nadie.',
  }
  const contestadas = simulacion.turnos.filter((t) => t.respuesta || t.hablada).length

  return (
    <div className="pagina">
      <header className="titulo">
        <h1 tabIndex={-1}>
          Respondiste {contestadas} de {simulacion.turnos.length}
        </h1>
        <p>
          {resumen
            ? `Lo que más te ayudaría ahora: ${CONSEJOS[resumen[0]].charAt(0).toLowerCase()}${CONSEJOS[resumen[0]].slice(1)}`
            : contestadas
              ? 'Compara tus respuestas con los ejemplos y quédate con una idea para mejorar.'
              : 'Saltaste todas las preguntas. Vuelve a intentarlo con la entrevista corta.'}
        </p>
      </header>
      <div className="fila">{acciones}</div>
      <Respuestas simulacion={simulacion} />
    </div>
  )
}

function Respuestas({ simulacion }: { simulacion: Simulacion }) {
  return (
    <ol className="informe">
      {simulacion.turnos.map((t, i) => {
        const p = preguntaPorId(t.preguntaId)
        if (!p) return null
        const todo = [t.respuesta, t.respuestaRepregunta].filter(Boolean).join(' ')
        return (
          <li key={i} className="hoja">
            <h2>{p.texto}</h2>
            {t.respuesta && <p className="informe-respuesta">{t.respuesta}</p>}
            {t.repregunta && (
              <div className="informe-repregunta">
                <h3>{t.repregunta}</h3>
                <p className="informe-respuesta">{t.respuestaRepregunta || 'Sin respuesta'}</p>
              </div>
            )}
            {t.hablada && <p className="nota">Respondiste en voz alta ({reloj(t.segundos)}). El audio no se guarda.</p>}
            {!t.respuesta && !t.hablada && <p className="nota">Saltaste esta pregunta.</p>}
            {todo && <Revision analisis={revisar(p, todo)} />}
            <details className="ver-ejemplo">
              <summary>Ver un ejemplo de respuesta</summary>
              <p>{p.ejemplo}</p>
              <p>
                <Link to={`/preguntas/${p.id}`}>Practicar esta pregunta</Link>
              </p>
            </details>
          </li>
        )
      })}
    </ol>
  )
}
