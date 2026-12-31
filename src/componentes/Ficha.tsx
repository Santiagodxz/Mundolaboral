import type { ReactNode } from 'react'
import { fechaCorta } from '../lib/fechas'

/** La ficha de turno: cada sesión completada avanza el número. */
export function Ficha({
  numero,
  nombre,
  detalle,
  sello,
  children,
}: {
  numero: number
  nombre?: string
  detalle: string
  /** Fecha en la que se completó: estampa el sello. */
  sello?: string
  children: ReactNode
}) {
  return (
    <div className="ficha">
      <div className="ficha-cuerpo">
        <p className="ficha-rotulo">{nombre ? <>Turno de <span className="a-mano">{nombre}</span></> : 'Tu turno'}</p>
        <p className="ficha-numero">{String(numero).padStart(3, '0')}</p>
        <p>{detalle}</p>
        {sello && (
          <p className="sello">
            Practicado
            <br />
            {fechaCorta(sello)}
          </p>
        )}
      </div>
      <div className="ficha-talon">{children}</div>
    </div>
  )
}
