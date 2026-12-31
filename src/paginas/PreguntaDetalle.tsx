import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { Revision } from '../componentes/Revision'
import { CATEGORIAS, nombreCompetencia } from '../data/catalogos'
import { PREGUNTAS, preguntaPorId } from '../data/preguntas'
import { actualizar, usarEstado } from '../lib/almacen'
import { analizar, type Analisis } from '../lib/analisis'
import { pideHistoria } from '../lib/entrevista'
import type { Pregunta } from '../tipos'

export function PreguntaDetalle() {
  const p = preguntaPorId(useParams().id ?? '')
  return p ? <Detalle key={p.id} p={p} /> : <Navigate to="/preguntas" replace />
}

function Detalle({ p }: { p: Pregunta }) {
  const { respuestas, historias } = usarEstado()
  const [analisis, setAnalisis] = useState<Analisis | null>(null)
  const texto = respuestas[p.id] ?? ''
  const ingles = p.categoria === 'ingles'
  const siguiente = PREGUNTAS[(PREGUNTAS.indexOf(p) + 1) % PREGUNTAS.length]
  const utiles = p.competencia ? historias.filter((h) => h.competencias.includes(p.competencia!)) : []

  const escribir = (valor: string) =>
    actualizar((e) => {
      const r = { ...e.respuestas }
      if (valor) r[p.id] = valor
      else delete r[p.id]
      return { ...e, respuestas: r }
    })

  return (
    <div className="pagina pagina-lectura">
      <Link to="/preguntas" className="volver">
        <ArrowLeft size={20} aria-hidden /> Banco de preguntas
      </Link>
      <header className="titulo">
        <h1 lang={ingles ? 'en' : undefined}>{p.texto}</h1>
        <p className="nota">{CATEGORIAS.find((c) => c.id === p.categoria)?.nombre}</p>
      </header>

      <div className="hoja hoja-lectura">
        <section>
          <h2>Qué quieren saber</h2>
          <p>{p.buscan}</p>
        </section>
        <section>
          <h2>Cómo armarla</h2>
          <ol className="pasos" lang={ingles ? 'en' : undefined}>
            {p.guia.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2>Qué evitar</h2>
          <p>{p.evita}</p>
        </section>
      </div>

      <section>
        <h2>Tu respuesta</h2>
        {utiles.length > 0 && (
          <p className="nota">
            Historias tuyas que sirven aquí: {utiles.map((h) => h.titulo || 'Sin título').join(', ')}. <Link to="/historias">Ver mis historias</Link>
          </p>
        )}
        {p.competencia && !utiles.length && (
          <p className="nota">
            Evalúa {nombreCompetencia(p.competencia).toLowerCase()}. <Link to="/historias">Prepara una historia</Link> que puedas usar aquí.
          </p>
        )}
        <label className="campo">
          <span className="oculto">Tu respuesta</span>
          <textarea rows={7} value={texto} lang={ingles ? 'en' : undefined} onChange={(e) => escribir(e.target.value)} />
        </label>
        <div className="fila">
          <button
            className="boton"
            disabled={!texto.trim()}
            onClick={() => setAnalisis(analizar(texto, { ingles, experiencia: pideHistoria(p), preguntar: p.id === 'p-preguntas-tuyas' }))}
          >
            Revisar mi respuesta
          </button>
          <span className="nota">Se guarda mientras escribes.</span>
        </div>
        {analisis && <Revision analisis={analisis} />}
      </section>

      <details className="ver-ejemplo ver-ejemplo-grande">
        <summary>Ver un ejemplo de respuesta</summary>
        <p lang={ingles ? 'en' : undefined}>{p.ejemplo}</p>
        <p className="nota">Úsalo para ver la estructura. Tu respuesta tiene que contar algo que te haya pasado a ti.</p>
      </details>

      <p>
        Siguiente: <Link to={`/preguntas/${siguiente.id}`}>{siguiente.texto}</Link>
      </p>
    </div>
  )
}
