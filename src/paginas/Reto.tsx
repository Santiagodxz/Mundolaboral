import { X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { VistaEjercicio } from '../componentes/Ejercicio'
import { actualizar, registrar, usarEstado } from '../lib/almacen'
import { crearAzar, semillaNueva } from '../lib/azar'
import { ejercicioPsico, preparar } from '../lib/sesion'

const SEGUNDOS = 180
const reloj = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export function Reto() {
  const { recordReto } = usarEstado()
  const [fase, setFase] = useState<'inicio' | 'jugando' | 'fin'>('inicio')
  const [quedan, setQuedan] = useState(SEGUNDOS)
  const [n, setN] = useState(0)
  const [cuenta, setCuenta] = useState({ bien: 0, total: 0 })
  const [semilla, setSemilla] = useState(semillaNueva)
  const [recordPrevio, setRecordPrevio] = useState(0)
  const fin = useRef(0)

  const ej = useMemo(() => {
    const r = crearAzar(semilla + n)
    return preparar(ejercicioPsico(undefined, r), r)
  }, [semilla, n])

  useEffect(() => {
    if (fase !== 'jugando') return
    const t = setInterval(() => {
      const s = Math.max(0, Math.ceil((fin.current - Date.now()) / 1000))
      setQuedan(s)
      if (s === 0) setFase('fin')
    }, 250)
    return () => clearInterval(t)
  }, [fase])

  useEffect(() => {
    if (fase === 'fin') actualizar((e) => ({ ...e, recordReto: Math.max(e.recordReto, cuenta.bien) }))
  }, [fase, cuenta.bien])

  const empezar = () => {
    setRecordPrevio(recordReto)
    setSemilla(semillaNueva())
    setN(0)
    setCuenta({ bien: 0, total: 0 })
    setQuedan(SEGUNDOS)
    fin.current = Date.now() + SEGUNDOS * 1000
    setFase('jugando')
  }

  if (fase === 'jugando')
    return (
      <div className="sesion">
        <div className="sesion-barra">
          <Link to="/practicar" className="boton-icono" aria-label="Salir del reto">
            <X size={24} aria-hidden />
          </Link>
          <p className={`reto-reloj ${quedan <= 20 ? 'reto-poco' : ''}`} role="timer">
            {reloj(quedan)}
          </p>
          <p className="reto-cuenta">{cuenta.bien} correctas</p>
        </div>
        <h1 className="oculto">Reto de 3 minutos</h1>
        <div className="hoja" key={n}>
          <VistaEjercicio
            ej={ej}
            alResponder={(ok) => {
              registrar(ej.id, 'psicotecnicas', ok)
              setCuenta((c) => ({ bien: c.bien + (ok ? 1 : 0), total: c.total + 1 }))
            }}
            alContinuar={() => setN(n + 1)}
            textoContinuar="Siguiente"
          />
        </div>
      </div>
    )

  return (
    <div className="pagina">
      <header className="titulo">
        <h1>{fase === 'fin' ? `${cuenta.bien} correctas de ${cuenta.total}` : 'Reto de 3 minutos'}</h1>
        <p>
          {fase === 'fin'
            ? cuenta.bien > recordPrevio
              ? 'Es tu mejor resultado hasta ahora.'
              : `Tu récord sigue en ${recordPrevio}. En estas pruebas cuenta más la precisión que la velocidad.`
            : 'Series, figuras, porcentajes, códigos, analogías y lógica mezclados. Lee completa la pregunta antes de responder: es el error más común.'}
        </p>
      </header>
      <div className="fila">
        <button className="boton" onClick={empezar}>
          {fase === 'fin' ? 'Intentar de nuevo' : 'Empezar'}
        </button>
        <Link to="/practicar" className="boton-2">
          Volver a practicar
        </Link>
      </div>
      {fase === 'inicio' && recordReto > 0 && <p className="nota">Tu récord: {recordReto} correctas</p>}
    </div>
  )
}
