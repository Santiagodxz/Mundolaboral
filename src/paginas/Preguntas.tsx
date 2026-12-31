import { Check } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { CATEGORIAS, nombreCargo } from '../data/catalogos'
import { PREGUNTAS } from '../data/preguntas'
import { usarEstado } from '../lib/almacen'

const simple = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export function Preguntas() {
  const { respuestas } = usarEstado()
  const [filtros, setFiltros] = useSearchParams()
  const categoria = filtros.get('tema') ?? ''
  const texto = filtros.get('buscar') ?? ''

  const cambiar = (clave: string, valor: string) =>
    setFiltros(
      (f) => {
        if (valor) f.set(clave, valor)
        else f.delete(clave)
        return f
      },
      { replace: true },
    )

  const b = simple(texto.trim())
  const lista = PREGUNTAS.filter(
    (p) => (!categoria || p.categoria === categoria) && (!b || simple(`${p.texto} ${p.buscan} ${p.cargo ? nombreCargo(p.cargo) : ''}`).includes(b)),
  )

  return (
    <div className="pagina">
      <header className="titulo">
        <h1>Banco de preguntas</h1>
        <p>{PREGUNTAS.length} preguntas de entrevista con lo que buscan saber, una guía para responder y un ejemplo.</p>
      </header>

      <div className="filtros">
        <label className="casilla">
          <span>Buscar</span>
          <input type="search" value={texto} onChange={(e) => cambiar('buscar', e.target.value)} />
        </label>
        <label className="casilla">
          <span>Tema</span>
          <select value={categoria} onChange={(e) => cambiar('tema', e.target.value)}>
            <option value="">Todos los temas</option>
            {CATEGORIAS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="oculto" role="status">
        {lista.length} preguntas
      </p>
      {lista.length === 0 ? (
        <div className="vacio">
          <p>No hay preguntas con “{texto}”.</p>
          <button className="boton-2" onClick={() => setFiltros({}, { replace: true })}>
            Ver todas
          </button>
        </div>
      ) : (
        CATEGORIAS.map((c) => {
          const grupo = lista.filter((p) => p.categoria === c.id)
          if (!grupo.length) return null
          return (
            <section key={c.id}>
              <h2>{c.nombre}</h2>
              <ul className="listado">
                {grupo.map((p) => (
                  <li key={p.id}>
                    <Link to={`/preguntas/${p.id}`} lang={p.categoria === 'ingles' ? 'en' : undefined}>
                      {p.texto}
                    </Link>
                    {p.cargo && <span className="nota">{nombreCargo(p.cargo)}</span>}
                    {respuestas[p.id] && (
                      <span className="listado-ok">
                        <Check size={18} aria-hidden /> Con respuesta
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )
        })
      )}
    </div>
  )
}
