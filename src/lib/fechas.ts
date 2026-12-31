/** Fechas locales en formato AAAA-MM-DD, sin horas para evitar saltos por zona horaria. */
export function iso(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const hoy = () => iso(new Date())

const aFecha = (s: string) => {
  const [a, m, d] = s.split('-').map(Number)
  return new Date(a, m - 1, d, 12)
}

export function sumarDias(fecha: string, dias: number) {
  const d = aFecha(fecha)
  d.setDate(d.getDate() + dias)
  return iso(d)
}

export const diasEntre = (desde: string, hasta: string) =>
  Math.round((aFecha(hasta).getTime() - aFecha(desde).getTime()) / 86_400_000)

export const fechaLarga = (s: string) =>
  aFecha(s).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })

export const fechaCorta = (s: string) => aFecha(s).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' })

/** Días seguidos de práctica. Si hoy aún no practicas, la racha de ayer sigue viva. */
export function racha(dias: Record<string, number>, referencia = hoy()) {
  let d = dias[referencia] ? referencia : sumarDias(referencia, -1)
  let n = 0
  while (dias[d]) {
    n++
    d = sumarDias(d, -1)
  }
  return n
}
