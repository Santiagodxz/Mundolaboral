import { FUENTES, type FuenteId } from '../data/fuentes'

export function CitaFuente({ id }: { id: FuenteId }) {
  const f = FUENTES[id]
  return (
    <p className="cita">
      Fuente:{' '}
      <a href={f.url} target="_blank" rel="noreferrer">
        {f.titulo}
      </a>
      , {f.entidad}.
    </p>
  )
}
