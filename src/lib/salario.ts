/** Valores de 2027. Para actualizar la calculadora cada año basta con cambiar este bloque. */
export const PARAMETROS = {
  anio: 2027,
  smmlv: 1_927_746,
  auxilio: 294_254,
  /** El auxilio de transporte aplica hasta este número de salarios mínimos. */
  topeAuxilio: 2,
  /** Desde este tope cambian las tarifas de salud; la calculadora llega hasta aquí. */
  topeCalculo: 3,
  empleado: { salud: 0.04, pension: 0.04 },
  independiente: { base: 0.4, salud: 0.125, pension: 0.16, arl: 0.00522 },
} as const

export const SALARIO_MAXIMO = PARAMETROS.smmlv * PARAMETROS.topeCalculo

export function calcularEmpleado(salario: number) {
  const { smmlv, auxilio, topeAuxilio, empleado } = PARAMETROS
  const salud = Math.round(salario * empleado.salud)
  const pension = Math.round(salario * empleado.pension)
  const transporte = salario <= smmlv * topeAuxilio ? auxilio : 0
  return {
    salud,
    pension,
    transporte,
    neto: salario - salud - pension + transporte,
    /** Prima y cesantías: un mes de cada una por año trabajado, incluido el auxilio. */
    prestacionesAnio: 2 * (salario + transporte),
  }
}

export function calcularIndependiente(honorarios: number) {
  const { smmlv, independiente: i } = PARAMETROS
  const base = Math.max(smmlv, Math.round(honorarios * i.base))
  const salud = Math.round(base * i.salud)
  const pension = Math.round(base * i.pension)
  const arl = Math.round(base * i.arl)
  return { base, salud, pension, arl, neto: honorarios - salud - pension - arl }
}

/** Honorarios que dejan el mismo dinero al año que un salario, contando prima y cesantías. */
export function honorariosEquivalentes(salario: number) {
  const e = calcularEmpleado(salario)
  const meta = e.neto + e.prestacionesAnio / 12
  let bajo = 0
  let alto = salario * 4
  for (let k = 0; k < 50; k++) {
    const medio = (bajo + alto) / 2
    if (calcularIndependiente(medio).neto < meta) bajo = medio
    else alto = medio
  }
  return Math.ceil(alto / 10_000) * 10_000
}

export const pesos = (n: number) => `$${Math.round(n).toLocaleString('es-CO')}`
