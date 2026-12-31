import { Link } from 'react-router'
import { AREAS } from '../data/catalogos'
import { CAJA_DOMINADA, usarEstado } from '../lib/almacen'
import { hoy } from '../lib/fechas'
import { fijosDe } from '../lib/sesion'

const TIPOS_PSICO = [
  { id: 'series', nombre: 'Series de números' },
  { id: 'matrices', nombre: 'Figuras' },
  { id: 'porcentajes', nombre: 'Porcentajes y cálculo' },
  { id: 'atencion', nombre: 'Atención' },
  { id: 'verbales', nombre: 'Analogías' },
  { id: 'logica', nombre: 'Lógica' },
]

export function Practicar() {
  const estado = usarEstado()
  const dia = hoy()
  return (
    <div className="pagina">
      <header className="titulo">
        <h1>Practicar por área</h1>
        <p>Cada ronda trae ocho ejercicios. Lo que fallas vuelve pronto; lo que dominas aparece cada vez menos.</p>
      </header>

      <ul className="areas">
        {AREAS.map((a) => {
          const fijos = fijosDe(a.id)
          const dominados = fijos.filter((e) => (estado.ejercicios[e.id]?.caja ?? 0) >= CAJA_DOMINADA).length
          const pendientes = fijos.filter((e) => estado.ejercicios[e.id] && estado.ejercicios[e.id].vence <= dia).length
          return (
            <li key={a.id}>
              <span className="areas-color" style={{ background: `var(--copia-${a.copia})` }} aria-hidden />
              <div className="areas-texto">
                <h2>{a.nombre}</h2>
                <p>{a.descripcion}</p>
                {a.id === 'psicotecnicas' ? (
                  <ul className="etiquetas" aria-label="Practicar un solo tipo">
                    {TIPOS_PSICO.map((t) => (
                      <li key={t.id}>
                        <Link to={`/practicar/psicotecnicas?tipo=${t.id}`}>{t.nombre}</Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="nota">
                    {dominados} de {fijos.length} dominados
                    {pendientes > 0 && `, ${pendientes} por repasar hoy`}
                  </p>
                )}
              </div>
              <Link to={`/practicar/${a.id}`} className="boton" aria-label={`Practicar ${a.nombre}`}>
                Practicar
              </Link>
            </li>
          )
        })}
      </ul>

      <section className="franja">
        <div>
          <h2>Reto de 3 minutos</h2>
          <p>Resuelve todas las psicotécnicas que puedas contra el reloj, como en la prueba real.</p>
          {estado.recordReto > 0 && <p className="nota">Tu récord: {estado.recordReto} correctas</p>}
        </div>
        <Link to="/reto" className="boton">
          Empezar el reto
        </Link>
      </section>
    </div>
  )
}
