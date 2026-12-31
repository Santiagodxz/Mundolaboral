import { Check } from 'lucide-react'
import { Link } from 'react-router'
import { Ficha } from '../componentes/Ficha'
import { AREAS, CARGOS } from '../data/catalogos'
import { actualizar, CAJA_DOMINADA, usarEstado } from '../lib/almacen'
import { diasEntre, fechaLarga, hoy, sumarDias } from '../lib/fechas'
import { armarPlan } from '../lib/plan'
import { fijosDe, POR_TURNO } from '../lib/sesion'
import type { CargoId } from '../tipos'

function titular(nombre: string, faltan: number | null, turnos: number) {
  if (faltan === 0) return 'Hoy es tu entrevista. Un último repaso.'
  if (faltan === 1) return 'Mañana es tu entrevista.'
  if (faltan !== null && faltan > 1) return `Faltan ${faltan} días para tu entrevista.`
  if (turnos > 0) return nombre ? `Sigue tu turno, ${nombre}.` : 'Sigue tu turno.'
  return 'Practica la entrevista antes de que te llamen.'
}

export function Hoy() {
  const estado = usarEstado()
  const { perfil, turnos, turnoHecho } = estado
  const dia = hoy()
  const hecho = turnoHecho === dia
  const diferencia = perfil.fecha ? diasEntre(dia, perfil.fecha) : null
  const faltan = diferencia !== null && diferencia >= 0 ? diferencia : null

  return (
    <>
      <section className="portada">
        <div className="portada-fila">
          <div className="portada-texto">
            <h1>{titular(perfil.nombre, faltan, turnos)}</h1>
            <p>
              Ejercicios cortos con las preguntas, pruebas y situaciones de los procesos de selección en Colombia. Responde, mira qué
              mejorar y vuelve mañana.
            </p>
            <Link to="/simulador" className="boton-2">
              Simular una entrevista
            </Link>
          </div>
          <Ficha
            numero={hecho ? turnos : turnos + 1}
            nombre={perfil.nombre}
            detalle={`${POR_TURNO} ejercicios, unos 8 minutos`}
            sello={hecho ? dia : undefined}
          >
            <Link to="/turno" className="boton">
              {hecho ? 'Hacer otro turno' : 'Empezar mi turno'}
            </Link>
          </Ficha>
        </div>
      </section>

      <div className="pagina">
        <Formulario />
        {faltan !== null && <Plan faltan={faltan} />}

        <section>
          <h2>Elige qué practicar</h2>
          <ul className="copias">
            {AREAS.map((a) => {
              const fijos = fijosDe(a.id)
              const dominados = fijos.filter((e) => (estado.ejercicios[e.id]?.caja ?? 0) >= CAJA_DOMINADA).length
              const intentos = estado.areas[a.id]?.intentos ?? 0
              return (
                <li key={a.id} style={{ background: `var(--copia-${a.copia})` }}>
                  <Link to={`/practicar/${a.id}`}>
                    <h3>{a.nombre}</h3>
                  </Link>
                  <p>{a.descripcion}</p>
                  <p className="copias-dato">
                    {a.id === 'psicotecnicas'
                      ? intentos
                        ? `${intentos} ${intentos === 1 ? 'resuelto' : 'resueltos'}`
                        : 'Ejercicios sin límite'
                      : dominados
                        ? `${dominados} de ${fijos.length} dominados`
                        : `${fijos.length} ejercicios`}
                  </p>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </>
  )
}

function Formulario() {
  const { perfil } = usarEstado()
  const cambiar = (p: Partial<typeof perfil>) => actualizar((e) => ({ ...e, perfil: { ...e.perfil, ...p } }))
  return (
    <section aria-labelledby="titulo-formulario">
      <h2 id="titulo-formulario">Tu próxima entrevista</h2>
      <div className="formulario">
        <label className="casilla">
          <span>Nombre</span>
          <input
            type="text"
            autoComplete="given-name"
            maxLength={24}
            value={perfil.nombre}
            onChange={(e) => cambiar({ nombre: e.target.value })}
          />
        </label>
        <label className="casilla">
          <span>Cargo al que aspiras</span>
          <select value={perfil.cargo} onChange={(e) => cambiar({ cargo: e.target.value as CargoId })}>
            {CARGOS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="casilla">
          <span>Fecha de la entrevista</span>
          <input type="date" min={hoy()} value={perfil.fecha} onChange={(e) => cambiar({ fecha: e.target.value })} />
        </label>
      </div>
      <p className="nota">
        {perfil.fecha ? 'Tus ejercicios y tu plan se ajustan a estos datos.' : 'Si pones la fecha, te armamos un plan día por día.'}
      </p>
    </section>
  )
}

function Plan({ faltan }: { faltan: number }) {
  const { plan } = usarEstado()
  const dia = hoy()
  const alternar = (id: string) =>
    actualizar((e) => ({ ...e, plan: e.plan.includes(id) ? e.plan.filter((x) => x !== id) : [...e.plan, id] }))
  const cuando = (d: number) => (d === 0 ? 'Hoy' : d === 1 ? 'Mañana' : fechaLarga(sumarDias(dia, d)))

  return (
    <section>
      <h2>Tu plan hasta la entrevista</h2>
      <ol className="plan">
        {armarPlan(faltan).map((g) => (
          <li key={g.dia}>
            <h3>{cuando(g.dia)}</h3>
            <ul>
              {g.pasos.map((p) => {
                const listo = plan.includes(p.id)
                return (
                  <li key={p.id} className={listo ? 'plan-listo' : ''}>
                    <button className="chulo" aria-pressed={listo} aria-label={`Marcar como hecho: ${p.titulo}`} onClick={() => alternar(p.id)}>
                      {listo && <Check size={20} aria-hidden />}
                    </button>
                    <Link to={p.ruta}>{p.titulo}</Link>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
