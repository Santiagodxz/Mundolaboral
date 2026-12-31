import { ArrowDown, ArrowUp, Check, X } from 'lucide-react'
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { preguntaPorId } from '../data/preguntas'
import { actualizar, obtener } from '../lib/almacen'
import { analizar, type Analisis } from '../lib/analisis'
import { barajar, crearAzar, semillaNueva } from '../lib/azar'
import { pideHistoria } from '../lib/entrevista'
import type { EjEscribir, Ejercicio, EjMarcar, EjOpcion, EjOrdenar, EjVeredicto } from '../tipos'
import { CitaFuente } from './CitaFuente'
import { describirCelda, DibujoCelda, Patrones } from './Figura'
import { Revision } from './Revision'

interface Props<T extends Ejercicio> {
  ej: T
  /** Se llama una vez, cuando la persona responde. */
  alResponder: (acierto: boolean) => void
  alContinuar: () => void
  textoContinuar?: string
}

export function VistaEjercicio(props: Props<Ejercicio>) {
  const { ej } = props
  switch (ej.tipo) {
    case 'opcion':
      return <Opcion {...props} ej={ej} />
    case 'veredicto':
      return <Veredicto {...props} ej={ej} />
    case 'marcar':
      return <Marcar {...props} ej={ej} />
    case 'ordenar':
      return <Ordenar {...props} ej={ej} />
    case 'escribir':
      return <Escribir {...props} ej={ej} />
  }
}

function Encabezado({ ej, cita = false }: { ej: Ejercicio; cita?: boolean }) {
  return (
    <div className="ej-encabezado">
      {ej.contexto && <p className={cita ? 'ej-cita' : 'ej-contexto'}>{ej.contexto}</p>}
      <h2 className="ej-enunciado">{ej.enunciado}</h2>
    </div>
  )
}

function Resultado({
  acierto,
  titulo,
  children,
  alContinuar,
  textoContinuar = 'Continuar',
}: {
  acierto: boolean
  titulo: string
  children: ReactNode
  alContinuar: () => void
  textoContinuar?: string
}) {
  const boton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    boton.current?.focus({ preventScroll: true })
    boton.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [])
  return (
    <div className={`resultado ${acierto ? 'resultado-bien' : 'resultado-mal'}`}>
      <div role="status">
        <p className="resultado-titulo">
          {acierto ? <Check size={24} aria-hidden /> : <X size={24} aria-hidden />}
          {titulo}
        </p>
        {children}
      </div>
      <button ref={boton} className="boton" onClick={alContinuar}>
        {textoContinuar}
      </button>
    </div>
  )
}

const LETRAS = ['A', 'B', 'C', 'D']

function Opcion({ ej, alResponder, alContinuar, textoContinuar }: Props<EjOpcion>) {
  const [elegida, setElegida] = useState<number | null>(null)
  const responder = (i: number) => {
    if (elegida !== null) return
    setElegida(i)
    alResponder(i === ej.correcta)
  }

  // Atajos de teclado: A–D o 1–4.
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const i = 'abcd'.indexOf(e.key.toLowerCase()) >= 0 ? 'abcd'.indexOf(e.key.toLowerCase()) : Number(e.key) - 1
      if (i >= 0 && i < ej.opciones.length) responder(i)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  })

  const esSerie = ej.id.startsWith('g-series') || ej.id.startsWith('g-atencion')
  return (
    <>
      {esSerie ? (
        <div className="ej-encabezado">
          <p className="ej-datos">{ej.contexto}</p>
          <h2 className="ej-enunciado">{ej.enunciado}</h2>
        </div>
      ) : (
        <Encabezado ej={ej} />
      )}
      {ej.figura && (
        <>
          <Patrones />
          <div className="matriz" role="group" aria-label="Cuadro de tres por tres. Falta la última figura.">
            {ej.figura.celdas.map((c, i) => (
              <div key={i}>
                <DibujoCelda celda={c} />
              </div>
            ))}
            <div className="matriz-falta">?</div>
          </div>
        </>
      )}
      <div className={`opciones ${ej.figura ? 'opciones-figura' : ''} ${esSerie ? 'opciones-cortas' : ''}`} role="group" aria-label="Opciones">
        {ej.opciones.map((texto, i) => {
          const estado = elegida === null ? '' : i === ej.correcta ? 'es-correcta' : i === elegida ? 'es-errada' : 'es-otra'
          return (
            <button
              key={i}
              className={`opcion ${estado}`}
              aria-disabled={elegida !== null}
              aria-pressed={i === elegida}
              aria-label={ej.figura ? `Opción ${LETRAS[i]}: ${describirCelda(ej.figura.opciones[i])}` : undefined}
              onClick={() => responder(i)}
            >
              <span className="burbuja" aria-hidden>
                {elegida !== null && i === ej.correcta ? <Check size={18} /> : i === elegida ? <X size={18} /> : LETRAS[i]}
              </span>
              {ej.figura ? <DibujoCelda celda={ej.figura.opciones[i]} /> : <span>{texto}</span>}
            </button>
          )
        })}
      </div>
      {elegida !== null && (
        <Resultado
          acierto={elegida === ej.correcta}
          titulo={
            elegida === ej.correcta
              ? 'Correcto'
              : ej.figura
                ? `Era la ${LETRAS[ej.correcta]}`
                : ej.area === 'psicotecnicas'
                  ? `La respuesta es ${ej.opciones[ej.correcta]}`
                  : 'Había una mejor'
          }
          {...{ alContinuar, textoContinuar }}
        >
          <p>{ej.explicacion}</p>
          {ej.fuente && <CitaFuente id={ej.fuente} />}
        </Resultado>
      )}
    </>
  )
}

const VEREDICTOS = [
  { id: 'si', texto: 'Sí' },
  { id: 'no', texto: 'No' },
  { id: 'depende', texto: 'Depende' },
] as const

function Veredicto({ ej, alResponder, alContinuar, textoContinuar }: Props<EjVeredicto>) {
  const [elegida, setElegida] = useState<string | null>(null)
  const acierto = elegida === ej.respuesta
  return (
    <>
      <Encabezado ej={ej} cita />
      <div className="veredictos" role="group" aria-label="Tu respuesta">
        {VEREDICTOS.map((v) => {
          const estado = elegida === null ? '' : v.id === ej.respuesta ? 'es-correcta' : v.id === elegida ? 'es-errada' : 'es-otra'
          return (
            <button
              key={v.id}
              className={`opcion ${estado}`}
              aria-disabled={elegida !== null}
              aria-pressed={v.id === elegida}
              onClick={() => {
                if (elegida !== null) return
                setElegida(v.id)
                alResponder(v.id === ej.respuesta)
              }}
            >
              {v.texto}
            </button>
          )
        })}
      </div>
      {elegida !== null && (
        <Resultado
          acierto={acierto}
          titulo={acierto ? 'Correcto' : `La respuesta es “${VEREDICTOS.find((v) => v.id === ej.respuesta)!.texto}”`}
          {...{ alContinuar, textoContinuar }}
        >
          <p>{ej.explicacion}</p>
          {ej.quePuedesDecir && (
            <p>
              <strong>Puedes decir:</strong> “{ej.quePuedesDecir}”
            </p>
          )}
          {ej.fuente && <CitaFuente id={ej.fuente} />}
        </Resultado>
      )}
    </>
  )
}

function Marcar({ ej, alResponder, alContinuar, textoContinuar }: Props<EjMarcar>) {
  const [marcados, setMarcados] = useState<number[]>([])
  const [listo, setListo] = useState(false)
  const total = ej.fragmentos.filter((f) => f.alerta).length
  const halladas = marcados.filter((i) => ej.fragmentos[i].alerta).length
  const deMas = marcados.length - halladas
  const acierto = halladas === total && deMas === 0

  let titulo = 'Correcto: encontraste todo'
  if (total === 0) titulo = acierto ? 'Correcto: no había alertas' : 'Aquí no había alertas'
  else if (!acierto) titulo = `Encontraste ${halladas} de ${total}${deMas ? ` y marcaste ${deMas} de más` : ''}`

  return (
    <>
      <Encabezado ej={ej} />
      <div className="documento">
        <p className="documento-tipo">{ej.documento}</p>
        {ej.fragmentos.map((f, i) => {
          const marcado = marcados.includes(i)
          const estado = !listo ? (marcado ? 'es-marcado' : '') : f.alerta ? (marcado ? 'es-hallada' : 'es-omitida') : marcado ? 'es-de-mas' : ''
          return (
            <div key={i}>
              <button
                className={`fragmento ${estado}`}
                aria-pressed={marcado}
                aria-disabled={listo}
                onClick={() => !listo && setMarcados(marcado ? marcados.filter((x) => x !== i) : [...marcados, i])}
              >
                {f.texto}
              </button>
              {listo && f.alerta && (
                <p className="fragmento-nota">
                  {marcado ? <Check size={18} aria-hidden /> : <X size={18} aria-hidden />}
                  <span>
                    <span className="oculto">{marcado ? 'Encontrada: ' : 'Se te pasó: '}</span>
                    {f.alerta}
                  </span>
                </p>
              )}
              {listo && !f.alerta && marcado && <p className="fragmento-nota">Esto está bien.</p>}
            </div>
          )
        })}
      </div>
      {!listo ? (
        <button
          className="boton"
          onClick={() => {
            setListo(true)
            alResponder(acierto)
          }}
        >
          {marcados.length ? `Comprobar ${marcados.length} ${marcados.length === 1 ? 'marca' : 'marcas'}` : 'Comprobar sin marcas'}
        </button>
      ) : (
        <Resultado acierto={acierto} titulo={titulo} {...{ alContinuar, textoContinuar }}>
          <p>{ej.cierre}</p>
          {ej.fuente && <CitaFuente id={ej.fuente} />}
        </Resultado>
      )}
    </>
  )
}

function Ordenar({ ej, alResponder, alContinuar, textoContinuar }: Props<EjOrdenar>) {
  const inicial = useMemo(() => {
    const correcto = ej.partes.map((_, i) => i)
    let orden = correcto
    // Nunca se muestra ya resuelto.
    while (orden.every((x, i) => x === i)) orden = barajar(crearAzar(semillaNueva()), correcto)
    return orden
  }, [ej])
  const [orden, setOrden] = useState(inicial)
  const [listo, setListo] = useState(false)
  const [aviso, setAviso] = useState('')
  const lista = useRef<HTMLOListElement>(null)
  const movida = useRef<{ i: number; d: -1 | 1 } | null>(null)
  const acierto = orden.every((x, i) => x === i)

  // El foco acompaña a la frase que se movió, para seguir ordenando con el teclado.
  useEffect(() => {
    if (!movida.current) return
    const { i, d } = movida.current
    movida.current = null
    const botones = lista.current?.children[i]?.querySelectorAll('button')
    const mismo = botones?.[d === -1 ? 0 : 1]
    ;(mismo?.disabled ? botones?.[d === -1 ? 1 : 0] : mismo)?.focus()
  }, [orden])

  const mover = (i: number, d: -1 | 1) => {
    movida.current = { i: i + d, d }
    const nuevo = [...orden]
    ;[nuevo[i], nuevo[i + d]] = [nuevo[i + d], nuevo[i]]
    setOrden(nuevo)
    setAviso(`Ahora está en la posición ${i + d + 1} de ${orden.length}.`)
  }

  return (
    <>
      <Encabezado ej={ej} />
      <ol className="ordenar" ref={lista}>
        {orden.map((parte, i) => (
          <li key={parte} className={listo ? (parte === i ? 'es-correcta' : 'es-errada') : ''}>
            <span className="ordenar-num" aria-hidden>
              {i + 1}
            </span>
            <p>
              {listo && <strong>{ej.partes[parte].etiqueta}. </strong>}
              {ej.partes[parte].texto}
            </p>
            {!listo && (
              <div className="ordenar-botones">
                <button onClick={() => mover(i, -1)} disabled={i === 0} aria-label={`Subir: ${ej.partes[parte].texto}`}>
                  <ArrowUp size={20} aria-hidden />
                </button>
                <button onClick={() => mover(i, 1)} disabled={i === orden.length - 1} aria-label={`Bajar: ${ej.partes[parte].texto}`}>
                  <ArrowDown size={20} aria-hidden />
                </button>
              </div>
            )}
          </li>
        ))}
      </ol>
      <p className="oculto" role="status">
        {aviso}
      </p>
      {!listo ? (
        <button
          className="boton"
          onClick={() => {
            setListo(true)
            alResponder(acierto)
          }}
        >
          Comprobar orden
        </button>
      ) : (
        <Resultado acierto={acierto} titulo={acierto ? 'Correcto' : 'El orden es situación, tarea, acción y resultado'} {...{ alContinuar, textoContinuar }}>
          <p>{ej.explicacion}</p>
        </Resultado>
      )}
    </>
  )
}

function Escribir({ ej, alResponder, alContinuar, textoContinuar }: Props<EjEscribir>) {
  const pregunta = preguntaPorId(ej.preguntaId)!
  const [texto, setTexto] = useState(() => obtener().respuestas[pregunta.id] ?? '')
  const [analisis, setAnalisis] = useState<Analisis | null>(null)
  const [decidido, setDecidido] = useState(false)

  const revisar = () => {
    actualizar((e) => ({ ...e, respuestas: { ...e.respuestas, [pregunta.id]: texto } }))
    setAnalisis(analizar(texto, { ingles: pregunta.categoria === 'ingles', experiencia: pideHistoria(pregunta), preguntar: pregunta.id === 'p-preguntas-tuyas' }))
  }
  const decidir = (bien: boolean) => {
    if (decidido) return
    setDecidido(true)
    alResponder(bien)
    alContinuar()
  }

  return (
    <>
      <div className="ej-encabezado">
        <p className="ej-contexto">Responde como si estuvieras en la entrevista.</p>
        <h2 className="ej-enunciado">{ej.enunciado}</h2>
      </div>
      <label className="campo">
        <span>Tu respuesta</span>
        <textarea rows={6} value={texto} onChange={(e) => setTexto(e.target.value)} />
      </label>
      {!analisis ? (
        <div className="fila">
          <button className="boton" disabled={!texto.trim()} onClick={revisar}>
            Revisar mi respuesta
          </button>
          <button className="boton-texto" onClick={() => decidir(false)}>
            Dejarla para después
          </button>
          <details className="pista">
            <summary>Ver una guía</summary>
            <ol>
              {pregunta.guia.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ol>
          </details>
        </div>
      ) : (
        <>
          <Revision analisis={analisis} />
          <div className="ejemplo">
            <h3>Así podría sonar</h3>
            <p>{pregunta.ejemplo}</p>
          </div>
          <div className="fila">
            <button className="boton-2" onClick={revisar} disabled={!texto.trim()}>
              Revisar de nuevo
            </button>
          </div>
          <fieldset className="decidir">
            <legend>¿La dirías así en la entrevista?</legend>
            <button className="boton" onClick={() => decidir(true)}>
              Sí{textoContinuar && textoContinuar !== 'Continuar' ? `, ${textoContinuar.toLowerCase()}` : ', continuar'}
            </button>
            <button className="boton-2" onClick={() => decidir(false)}>
              Quiero practicarla más
            </button>
          </fieldset>
        </>
      )}
    </>
  )
}
