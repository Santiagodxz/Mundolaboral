import { PaginaGuia } from '../componentes/PaginaGuia'
import { FECHA_CONSULTA, type Fuente, FUENTES } from '../data/fuentes'

const TIPOS: { id: Fuente['tipo']; nombre: string }[] = [
  { id: 'norma', nombre: 'Leyes, decretos y sentencias' },
  { id: 'dato', nombre: 'Cifras' },
  { id: 'guia', nombre: 'Guías y prensa' },
]

export function GuiaFuentes() {
  const todas: Fuente[] = Object.values(FUENTES)
  return (
    <PaginaGuia
      titulo="Fuentes"
      intro={`Consultadas el ${FECHA_CONSULTA}. Las normas cambian: confirma en el enlace antes de usarlas en un reclamo.`}
    >
      {TIPOS.map((t) => (
        <section key={t.id}>
          <h2>{t.nombre}</h2>
          <ul className="fuentes">
            {todas
              .filter((f) => f.tipo === t.id)
              .map((f) => (
                <li key={f.url + f.titulo}>
                  <a href={f.url} target="_blank" rel="noreferrer">
                    {f.titulo}
                  </a>
                  <p className="nota">
                    {f.entidad}. {f.uso}
                  </p>
                </li>
              ))}
          </ul>
        </section>
      ))}
      <section>
        <h2>Qué es propio de esta plataforma</h2>
        <p>
          Las preguntas, ejemplos, casos, ofertas y hojas de vida son textos creados para practicar. Los nombres de personas y empresas que
          aparecen en ellos son inventados.
        </p>
      </section>
    </PaginaGuia>
  )
}
