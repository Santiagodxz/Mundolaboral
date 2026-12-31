import type { Celda } from '../tipos'

const RELLENOS = ['vacío', 'lleno', 'rayado']
const NOMBRES = { circulo: ['círculo', 'círculos'], cuadrado: ['cuadrado', 'cuadrados'], triangulo: ['triángulo', 'triángulos'] }

export const describirCelda = (c: Celda) =>
  `${c.cantidad} ${NOMBRES[c.forma][c.cantidad === 1 ? 0 : 1]} con relleno ${RELLENOS[c.relleno]}`

const CENTROS = {
  1: [[50, 50]],
  2: [
    [28, 50],
    [72, 50],
  ],
  3: [
    [50, 28],
    [28, 72],
    [72, 72],
  ],
} as const

export function DibujoCelda({ celda }: { celda: Celda }) {
  const r = celda.cantidad === 1 ? 26 : 17
  const relleno = ['var(--papel)', 'currentColor', 'url(#rayas)'][celda.relleno]
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={describirCelda(celda)}>
      {CENTROS[celda.cantidad].map(([x, y], i) => {
        const comun = { fill: relleno, stroke: 'currentColor', strokeWidth: 4, strokeLinejoin: 'round' as const }
        if (celda.forma === 'circulo') return <circle key={i} cx={x} cy={y} r={r} {...comun} />
        if (celda.forma === 'cuadrado') return <rect key={i} x={x - r * 0.9} y={y - r * 0.9} width={r * 1.8} height={r * 1.8} {...comun} />
        return <path key={i} d={`M${x} ${y - r}L${x + r} ${y + r * 0.8}H${x - r}z`} {...comun} />
      })}
    </svg>
  )
}

/** Patrón compartido por todas las figuras de la página. */
export const Patrones = () => (
  <svg width="0" height="0" className="oculto" aria-hidden>
    <defs>
      <pattern id="rayas" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="9" height="9" fill="#fff" />
        <rect width="4" height="9" fill="#14205c" />
      </pattern>
    </defs>
  </svg>
)
