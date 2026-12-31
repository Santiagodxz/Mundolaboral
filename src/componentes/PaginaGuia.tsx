import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

export function PaginaGuia({ titulo, intro, children }: { titulo: string; intro: string; children: ReactNode }) {
  return (
    <div className="pagina pagina-lectura">
      <Link to="/guia" className="volver">
        <ArrowLeft size={20} aria-hidden /> Guía
      </Link>
      <header className="titulo">
        <h1>{titulo}</h1>
        <p>{intro}</p>
      </header>
      {children}
    </div>
  )
}
