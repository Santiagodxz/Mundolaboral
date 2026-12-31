import { BookOpen, CalendarCheck, Compass, MessagesSquare, PencilLine } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router'
import { FECHA_CONSULTA } from './data/fuentes'
import { racha } from './lib/fechas'
import { usarEstado } from './lib/almacen'
import { Guia } from './paginas/Guia'
import { GuiaDerechos } from './paginas/GuiaDerechos'
import { GuiaDia } from './paginas/GuiaDia'
import { GuiaFuentes } from './paginas/GuiaFuentes'
import { GuiaProceso } from './paginas/GuiaProceso'
import { GuiaSalario } from './paginas/GuiaSalario'
import { Historias } from './paginas/Historias'
import { Hoy } from './paginas/Hoy'
import { Practicar } from './paginas/Practicar'
import { PreguntaDetalle } from './paginas/PreguntaDetalle'
import { Preguntas } from './paginas/Preguntas'
import { Progreso } from './paginas/Progreso'
import { Reto } from './paginas/Reto'
import { SesionArea, SesionTurno } from './paginas/Sesion'
import { Simulador } from './paginas/Simulador'

const MENU = [
  { a: '/', nombre: 'Hoy', Icono: CalendarCheck, exacto: true },
  { a: '/practicar', nombre: 'Practicar', Icono: PencilLine },
  { a: '/simulador', nombre: 'Simulador', Icono: MessagesSquare },
  { a: '/preguntas', nombre: 'Preguntas', Icono: BookOpen },
  { a: '/guia', nombre: 'Guía', Icono: Compass },
]

/** Al cambiar de página, sube al inicio y lleva el foco al título para lectores de pantalla. */
function usarCambioDePagina() {
  const { pathname } = useLocation()
  const primera = useRef(true)
  useEffect(() => {
    const titulo = document.querySelector<HTMLElement>('main h1')
    document.title = titulo?.textContent && pathname !== '/' ? `${titulo.textContent} · Mundolaboral` : 'Mundolaboral'
    if (primera.current) {
      primera.current = false
      return
    }
    window.scrollTo(0, 0)
    titulo?.setAttribute('tabindex', '-1')
    titulo?.focus({ preventScroll: true })
  }, [pathname])
}

export function App() {
  usarCambioDePagina()
  const { dias } = usarEstado()
  const seguidos = racha(dias)

  return (
    <>
      <header className="cabecera">
        <div className="cabecera-fila">
          <Link to="/" className="marca">
            Mundolaboral
          </Link>
          <nav className="menu" aria-label="Principal">
            {MENU.map(({ a, nombre, Icono, exacto }) => (
              <NavLink key={a} to={a} end={exacto}>
                <Icono size={22} aria-hidden />
                <span>{nombre}</span>
              </NavLink>
            ))}
          </nav>
          <Link to="/progreso" className="racha">
            {seguidos > 1 ? `${seguidos} días seguidos` : 'Tu progreso'}
          </Link>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Hoy />} />
          <Route path="/turno" element={<SesionTurno />} />
          <Route path="/practicar" element={<Practicar />} />
          <Route path="/practicar/:area" element={<SesionArea />} />
          <Route path="/reto" element={<Reto />} />
          <Route path="/simulador" element={<Simulador />} />
          <Route path="/preguntas" element={<Preguntas />} />
          <Route path="/preguntas/:id" element={<PreguntaDetalle />} />
          <Route path="/historias" element={<Historias />} />
          <Route path="/guia" element={<Guia />} />
          <Route path="/guia/proceso" element={<GuiaProceso />} />
          <Route path="/guia/derechos" element={<GuiaDerechos />} />
          <Route path="/guia/salario" element={<GuiaSalario />} />
          <Route path="/guia/dia" element={<GuiaDia />} />
          <Route path="/guia/fuentes" element={<GuiaFuentes />} />
          <Route path="/progreso" element={<Progreso />} />
          <Route
            path="*"
            element={
              <div className="pagina">
                <h1>Esta página no existe</h1>
                <p>
                  Vuelve a <Link to="/">tu práctica de hoy</Link>.
                </p>
              </div>
            }
          />
        </Routes>
      </main>

      <footer className="pie">
        <p>
          Contenido educativo con <Link to="/guia/fuentes">fuentes colombianas</Link> consultadas el {FECHA_CONSULTA}. No reemplaza una
          asesoría jurídica.
        </p>
        <p>Tu progreso se guarda solo en este navegador.</p>
      </footer>
    </>
  )
}
