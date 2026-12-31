import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router'
import { VistaEjercicio } from '../componentes/Ejercicio'
import { Ficha } from '../componentes/Ficha'
import { AREAS, areaPorId } from '../data/catalogos'
import { actualizar, obtener, registrar, usarEstado } from '../lib/almacen'
import { semillaNueva } from '../lib/azar'
import { hoy, racha } from '../lib/fechas'
import type { TipoPsico } from '../lib/generadores'
import { sesionDeArea, sesionDelDia } from '../lib/sesion'
import type { AreaId, Ejercicio } from '../tipos'

export function SesionTurno() {
  return <Sesion nombre="Turno del día" crear={() => sesionDelDia(obtener(), semillaNueva())} esTurno salida="/" />
}

export function SesionArea() {
  const { area } = useParams()
  const [busqueda] = useSearchParams()
  const tipo = (busqueda.get('tipo') ?? undefined) as TipoPsico | undefined
  if (!AREAS.some((a) => a.id === area)) return <Navigate to="/practicar" replace />
  const id = area as AreaId
  return (
    <Sesion
      key={`${id}-${tipo}`}
      nombre={areaPorId(id).nombre}
      crear={() => sesionDeArea(id, obtener(), semillaNueva(), tipo)}
      salida="/practicar"
    />
  )
}

function Sesion({ nombre, crear, esTurno = false, salida }: { nombre: string; crear: () => Ejercicio[]; esTurno?: boolean; salida: string }) {
  const [lista, setLista] = useState(crear)
  const [ronda, setRonda] = useState(0)
  const [indice, setIndice] = useState(0)
  const [aciertos, setAciertos] = useState<boolean[]>([])
  const zona = useRef<HTMLDivElement>(null)
  const ej = lista[indice]

  useEffect(() => {
    if (indice === 0) return
    window.scrollTo(0, 0)
    zona.current?.focus({ preventScroll: true })
  }, [indice])

  const reiniciar = (nueva: Ejercicio[]) => {
    setLista(nueva)
    setIndice(0)
    setAciertos([])
    setRonda(ronda + 1)
    window.scrollTo(0, 0)
  }

  const continuar = () => {
    // El turno solo avanza la primera vez que se completa la sesión, no al repetir los fallados.
    if (indice + 1 === lista.length && esTurno && ronda === 0)
      actualizar((e) => ({ ...e, turnos: e.turnos + 1, turnoHecho: hoy() }))
    setIndice(indice + 1)
  }

  if (!ej)
    return (
      <Final
        {...{ lista, aciertos, esTurno, salida }}
        repetir={() => reiniciar(lista.filter((_, i) => !aciertos[i]))}
        otra={() => reiniciar(crear())}
      />
    )

  return (
    <div className="sesion">
      <div className="sesion-barra">
        <Link to={salida} className="boton-icono" aria-label="Salir de la sesión">
          <X size={24} aria-hidden />
        </Link>
        <div
          className="sesion-pasos"
          role="progressbar"
          aria-label="Avance"
          aria-valuemin={0}
          aria-valuemax={lista.length}
          aria-valuenow={indice}
          aria-valuetext={`Ejercicio ${indice + 1} de ${lista.length}`}
        >
          {lista.map((_, i) => (
            <span key={i} className={i < aciertos.length ? (aciertos[i] ? 'paso-bien' : 'paso-mal') : i === indice ? 'paso-actual' : ''} />
          ))}
        </div>
      </div>
      <div className="sesion-nombre">
        <h1>{nombre}</h1>
        {esTurno && <p>{areaPorId(ej.area).nombre}</p>}
      </div>
      <div className="hoja" ref={zona} tabIndex={-1} key={`${ronda}-${indice}`}>
        <VistaEjercicio
          ej={ej}
          alResponder={(ok) => {
            registrar(ej.id, ej.area, ok)
            setAciertos((a) => [...a, ok])
          }}
          alContinuar={continuar}
          textoContinuar={indice + 1 === lista.length ? 'Ver resultado' : 'Continuar'}
        />
      </div>
    </div>
  )
}

const resumir = (e: Ejercicio) => (e.tipo === 'marcar' ? e.documento : e.tipo === 'escribir' ? e.enunciado : e.contexto && !e.id.startsWith('g-') ? e.contexto : e.enunciado)

function Final({
  lista,
  aciertos,
  esTurno,
  salida,
  repetir,
  otra,
}: {
  lista: Ejercicio[]
  aciertos: boolean[]
  esTurno: boolean
  salida: string
  repetir: () => void
  otra: () => void
}) {
  const { turnos, dias, perfil } = usarEstado()
  const titulo = useRef<HTMLHeadingElement>(null)
  useEffect(() => titulo.current?.focus({ preventScroll: true }), [])
  const buenos = aciertos.filter(Boolean).length
  const fallados = lista.filter((_, i) => !aciertos[i])
  const seguidos = racha(dias)

  const acciones = (
    <>
      {fallados.length > 0 ? (
        <button className="boton" onClick={repetir}>
          Repetir {fallados.length === 1 ? 'el que falta' : `los ${fallados.length} que faltan`}
        </button>
      ) : (
        <button className="boton" onClick={otra}>
          Hacer otra ronda
        </button>
      )}
      <Link to={salida} className="boton-2">
        Terminar
      </Link>
    </>
  )

  return (
    <div className="pagina final">
      <header className="titulo">
        <h1 ref={titulo} tabIndex={-1}>
          {buenos} de {lista.length} listos
        </h1>
        <p>
          {fallados.length === 0
            ? 'Todo salió bien. Estos ejercicios volverán en unos días para que no se te olviden.'
            : 'Lo que fallaste volverá en tu próxima práctica.'}
          {seguidos > 1 && ` Llevas ${seguidos} días seguidos.`}
        </p>
      </header>

      {esTurno ? (
        <Ficha numero={turnos} nombre={perfil.nombre} detalle="Turno completado" sello={hoy()}>
          {acciones}
        </Ficha>
      ) : (
        <div className="fila">{acciones}</div>
      )}

      {fallados.length > 0 && (
        <section>
          <h2>Para repasar</h2>
          <ul className="repaso">
            {fallados.map((e) => (
              <li key={e.id}>
                <span className="punto" style={{ background: `var(--copia-${areaPorId(e.area).copia})` }} aria-hidden />
                <div>
                  <p>{resumir(e)}</p>
                  <p className="nota">{areaPorId(e.area).nombre}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
