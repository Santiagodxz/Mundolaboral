import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { AREAS } from '../data/catalogos'
import { actualizar, ESTADO_INICIAL, interpretar, usarEstado } from '../lib/almacen'
import { fechaLarga, hoy, racha, sumarDias } from '../lib/fechas'

const SEMANAS = 5
const INICIALES = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

export function Progreso() {
  const estado = usarEstado()
  const total = Object.values(estado.dias).reduce((a, b) => a + b, 0)
  const seguidos = racha(estado.dias)

  return (
    <div className="pagina">
      <header className="titulo">
        <h1>Tu progreso</h1>
        {total === 0 && (
          <p>
            Todavía no hay nada por mostrar. <Link to="/turno">Haz tu primer turno</Link> y aquí verás cómo avanzas.
          </p>
        )}
      </header>

      {total > 0 && (
        <>
          <dl className="cifras">
            <div>
              <dt>Días seguidos</dt>
              <dd>{seguidos}</dd>
            </div>
            <div>
              <dt>Ejercicios hechos</dt>
              <dd>{total}</dd>
            </div>
            <div>
              <dt>Entrevistas simuladas</dt>
              <dd>{estado.simulaciones.length}</dd>
            </div>
            <div>
              <dt>Récord del reto</dt>
              <dd>{estado.recordReto}</dd>
            </div>
          </dl>
          <div className="progreso-fila">
            <Calendario dias={estado.dias} />
            <section>
              <h2>Aciertos por área</h2>
              <ul className="barras">
                {AREAS.map((a) => {
                  const x = estado.areas[a.id]
                  const pct = x ? Math.round((x.aciertos / x.intentos) * 100) : 0
                  return (
                    <li key={a.id}>
                      <Link to={`/practicar/${a.id}`}>{a.nombre}</Link>
                      <span className="nota">{x ? `${x.aciertos} de ${x.intentos}` : 'Sin practicar'}</span>
                      <span className="barra" aria-hidden>
                        <span style={{ width: `${pct}%`, background: `var(--copia-${a.copia})` }} />
                      </span>
                    </li>
                  )
                })}
              </ul>
            </section>
          </div>
        </>
      )}
      <Datos />
    </div>
  )
}

function Calendario({ dias }: { dias: Record<string, number> }) {
  const dia = hoy()
  const [a, m, d] = dia.split('-').map(Number)
  const diaSemana = (new Date(a, m - 1, d).getDay() + 6) % 7
  const inicio = sumarDias(dia, -(diaSemana + 7 * (SEMANAS - 1)))
  const celdas = Array.from({ length: SEMANAS * 7 }, (_, i) => sumarDias(inicio, i))
  const activos = celdas.filter((f) => dias[f]).length
  return (
    <section>
      <h2>Últimas cinco semanas</h2>
      <p className="nota">Practicaste {activos === 1 ? '1 día' : `${activos} días`}.</p>
      <div className="calendario" role="img" aria-label={`Practicaste ${activos} de los últimos ${celdas.filter((f) => f <= dia).length} días.`}>
        {INICIALES.map((x, i) => (
          <span key={i} className="calendario-dia">
            {x}
          </span>
        ))}
        {celdas.map((f) => (
          <span
            key={f}
            title={`${fechaLarga(f)}: ${dias[f] ?? 0} ejercicios`}
            className={`${dias[f] ? 'activo' : ''} ${f === dia ? 'es-hoy' : ''} ${f > dia ? 'futuro' : ''}`}
          >
            {Number(f.slice(8))}
          </span>
        ))}
      </div>
    </section>
  )
}

function Datos() {
  const estado = usarEstado()
  const archivo = useRef<HTMLInputElement>(null)
  const [mensaje, setMensaje] = useState('')
  const [confirmar, setConfirmar] = useState(false)

  const descargar = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(estado)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `mundolaboral-${hoy()}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMensaje('Copia descargada.')
  }

  const cargar = async (f: File | undefined) => {
    if (!f) return
    const nuevo = interpretar(await f.text())
    if (nuevo) {
      actualizar(() => nuevo)
      setMensaje('Tu progreso quedó cargado en este navegador.')
    } else setMensaje('Ese archivo no es una copia de Mundolaboral. Elige el que descargaste desde esta página.')
    if (archivo.current) archivo.current.value = ''
  }

  return (
    <section>
      <h2>Tus datos</h2>
      <p>
        Todo queda guardado en este navegador, sin cuenta ni registro. Para pasar tu progreso a otro dispositivo, descarga una copia y cárgala
        allá.
      </p>
      <div className="fila">
        <button className="boton-2" onClick={descargar}>
          Descargar copia
        </button>
        <button className="boton-2" onClick={() => archivo.current?.click()}>
          Cargar copia
        </button>
        <input ref={archivo} type="file" accept="application/json,.json" hidden onChange={(e) => cargar(e.target.files?.[0])} />
        {confirmar ? (
          <>
            <button
              className="boton-sello"
              onClick={() => {
                actualizar(() => ESTADO_INICIAL)
                setConfirmar(false)
                setMensaje('Se borró todo tu progreso.')
              }}
            >
              Sí, borrar para siempre
            </button>
            <button className="boton-texto" onClick={() => setConfirmar(false)}>
              Cancelar
            </button>
          </>
        ) : (
          <button className="boton-texto" onClick={() => setConfirmar(true)}>
            Borrar todo
          </button>
        )}
      </div>
      <p role="status" className="nota">
        {mensaje}
      </p>
    </section>
  )
}
