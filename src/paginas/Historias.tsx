import { useState } from 'react'
import { Link } from 'react-router'
import { COMPETENCIAS, nombreCompetencia } from '../data/catalogos'
import { actualizar, usarEstado } from '../lib/almacen'
import { segundosHablados } from '../lib/analisis'
import type { CompetenciaId, Historia } from '../tipos'

const PARTES = [
  { id: 'situacion', nombre: 'Situación', ayuda: '¿Dónde y cuándo pasó? Una o dos frases.' },
  { id: 'tarea', nombre: 'Tarea', ayuda: '¿Qué te tocaba lograr a ti?' },
  { id: 'accion', nombre: 'Acción', ayuda: '¿Qué hiciste? En primera persona y con verbos. Es la parte más larga.' },
  { id: 'resultado', nombre: 'Resultado', ayuda: '¿Qué cambió? Si puedes, con una cifra.' },
] as const

const nueva = (): Historia => ({ id: String(Date.now()), titulo: '', competencias: [], situacion: '', tarea: '', accion: '', resultado: '' })
const palabras = (h: Historia) =>
  PARTES.map((p) => h[p.id])
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length

export function Historias() {
  const { historias } = usarEstado()
  const [editando, setEditando] = useState<Historia | null>(null)
  const cubiertas = new Set(historias.flatMap((h) => h.competencias))
  const faltan = COMPETENCIAS.filter((c) => !cubiertas.has(c.id))

  if (editando)
    return (
      <Editor
        key={editando.id}
        inicial={editando}
        existe={historias.some((h) => h.id === editando.id)}
        alGuardar={(h) => {
          actualizar((e) => ({
            ...e,
            historias: e.historias.some((x) => x.id === h.id) ? e.historias.map((x) => (x.id === h.id ? h : x)) : [...e.historias, h],
          }))
          setEditando(null)
        }}
        alBorrar={(id) => {
          actualizar((e) => ({ ...e, historias: e.historias.filter((x) => x.id !== id) }))
          setEditando(null)
        }}
        alCancelar={() => setEditando(null)}
      />
    )

  return (
    <div className="pagina">
      <header className="titulo">
        <h1>Mis historias</h1>
        <p>
          Con cuatro o cinco historias bien contadas respondes casi cualquier pregunta de competencias. Sirven el estudio, el voluntariado, el
          deporte o el negocio de la familia.
        </p>
      </header>
      <button className="boton" onClick={() => setEditando(nueva())}>
        Escribir una historia
      </button>

      {historias.length > 0 && (
        <ul className="historias">
          {historias.map((h) => (
            <li key={h.id} className="hoja">
              <h2>{h.titulo || 'Sin título'}</h2>
              <dl>
                {PARTES.map((p) => (
                  <div key={p.id}>
                    <dt>{p.nombre}</dt>
                    <dd>{h[p.id] || <span className="nota">Sin escribir</span>}</dd>
                  </div>
                ))}
              </dl>
              <p className="nota">
                {h.competencias.length ? `Sirve para: ${h.competencias.map((c) => nombreCompetencia(c).toLowerCase()).join(', ')}. ` : ''}
                Dura unos {segundosHablados(palabras(h))} hablando.
              </p>
              <button className="boton-2" onClick={() => setEditando(h)}>
                Editar
              </button>
            </li>
          ))}
        </ul>
      )}

      <section>
        <h2>{faltan.length === COMPETENCIAS.length ? 'Competencias que más evalúan' : faltan.length ? 'Te falta una historia para' : 'Ya cubres todas las competencias'}</h2>
        {faltan.length > 0 && (
          <dl className="competencias">
            {faltan.map((c) => (
              <div key={c.id}>
                <dt>{c.nombre}</dt>
                <dd>{c.definicion}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="nota">
          Varias vienen del <Link to="/guia/fuentes">Decreto 815 de 2018</Link>, que define las competencias para trabajar en el Estado.
        </p>
      </section>
    </div>
  )
}

function Editor({
  inicial,
  existe,
  alGuardar,
  alBorrar,
  alCancelar,
}: {
  inicial: Historia
  existe: boolean
  alGuardar: (h: Historia) => void
  alBorrar: (id: string) => void
  alCancelar: () => void
}) {
  const [h, setH] = useState(inicial)
  const [confirmar, setConfirmar] = useState(false)
  const alternar = (c: CompetenciaId) =>
    setH({ ...h, competencias: h.competencias.includes(c) ? h.competencias.filter((x) => x !== c) : [...h.competencias, c] })
  const vacia = !h.titulo.trim() && palabras(h) === 0

  return (
    <div className="pagina pagina-lectura">
      <header className="titulo">
        <h1>{existe ? 'Editar historia' : 'Nueva historia'}</h1>
      </header>
      <form
        className="hoja hoja-lectura"
        onSubmit={(e) => {
          e.preventDefault()
          alGuardar(h)
        }}
      >
        <label className="campo">
          <span>Título para recordarla</span>
          <input type="text" maxLength={60} value={h.titulo} onChange={(e) => setH({ ...h, titulo: e.target.value })} />
        </label>
        {PARTES.map((p) => (
          <label className="campo" key={p.id}>
            <span>{p.nombre}</span>
            <small>{p.ayuda}</small>
            <textarea rows={p.id === 'accion' ? 5 : 3} value={h[p.id]} onChange={(e) => setH({ ...h, [p.id]: e.target.value })} />
          </label>
        ))}
        <fieldset className="chips">
          <legend>¿Qué demuestra?</legend>
          {COMPETENCIAS.map((c) => (
            <label key={c.id}>
              <input type="checkbox" checked={h.competencias.includes(c.id)} onChange={() => alternar(c.id)} />
              {c.nombre}
            </label>
          ))}
        </fieldset>
        <div className="fila">
          <button className="boton" disabled={vacia}>
            Guardar historia
          </button>
          <button type="button" className="boton-2" onClick={alCancelar}>
            Cancelar
          </button>
          {existe &&
            (confirmar ? (
              <button type="button" className="boton-sello" onClick={() => alBorrar(h.id)}>
                Sí, borrar para siempre
              </button>
            ) : (
              <button type="button" className="boton-texto" onClick={() => setConfirmar(true)}>
                Borrar historia
              </button>
            ))}
        </div>
      </form>
    </div>
  )
}
