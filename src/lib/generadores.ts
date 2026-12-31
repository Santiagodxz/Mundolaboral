import type { Celda, EjOpcion, Forma } from '../tipos'
import { type Azar, barajar, crearAzar, elegir, entero } from './azar'

export type TipoPsico = 'series' | 'porcentajes' | 'matrices' | 'atencion' | 'verbales' | 'logica'

const num = (n: number) => n.toLocaleString('es-CO')
const pesos = (n: number) => `$${num(n)}`

/** Arma cuatro opciones numéricas distintas, positivas y ordenadas. */
function opcionesNumericas(r: Azar, correcta: number, candidatas: number[], formato: (n: number) => string) {
  const valores = new Set([correcta])
  for (const c of barajar(r, candidatas)) {
    if (valores.size === 4) break
    if (Number.isInteger(c) && c > 0) valores.add(c)
  }
  for (let paso = 1; valores.size < 4; paso++) valores.add(correcta + paso)
  const orden = [...valores].sort((a, b) => a - b)
  return { opciones: orden.map(formato), correcta: orden.indexOf(correcta) }
}

function serie(r: Azar, id: string): EjOpcion {
  const tipo = entero(r, 0, 5)
  const s: number[] = [entero(r, 2, 12)]
  let explicacion = ''
  let siguiente = 0
  if (tipo === 0) {
    const d = entero(r, 3, 12)
    while (s.length < 5) s.push(s[s.length - 1] + d)
    siguiente = s[4] + d
    explicacion = `Cada número suma ${d}.`
  } else if (tipo === 1) {
    const f = entero(r, 2, 3)
    s[0] = entero(r, 2, 5)
    while (s.length < 5) s.push(s[s.length - 1] * f)
    siguiente = s[4] * f
    explicacion = `Cada número se multiplica por ${f}.`
  } else if (tipo === 2) {
    const a = entero(r, 4, 9)
    const b = entero(r, 1, a - 2)
    while (s.length < 6) s.push(s[s.length - 1] + (s.length % 2 ? a : -b))
    siguiente = s[5] - b
    explicacion = `Se alternan dos pasos: suma ${a} y resta ${b}.`
  } else if (tipo === 3) {
    const inicio = entero(r, 1, 4)
    while (s.length < 5) s.push(s[s.length - 1] + inicio + s.length - 1)
    siguiente = s[4] + inicio + 4
    explicacion = `La diferencia crece de uno en uno: ${[0, 1, 2, 3, 4].map((k) => `+${inicio + k}`).join(', ')}.`
  } else if (tipo === 4) {
    s[0] = entero(r, 1, 4)
    s.push(s[0] + entero(r, 1, 4))
    while (s.length < 6) s.push(s[s.length - 1] + s[s.length - 2])
    siguiente = s[5] + s[4]
    explicacion = 'Cada número es la suma de los dos anteriores.'
  } else {
    const k = entero(r, 1, 3)
    s[0] = entero(r, 2, 5)
    while (s.length < 5) s.push(s[s.length - 1] * 2 + k)
    siguiente = s[4] * 2 + k
    explicacion = `Cada número se multiplica por 2 y suma ${k}.`
  }
  const ultimo = s[s.length - 1]
  const ops = opcionesNumericas(
    r,
    siguiente,
    [siguiente + 1, siguiente - 1, siguiente + 2, siguiente - 2, siguiente + 10, ultimo + (ultimo - s[s.length - 2]) + 3, siguiente - 3],
    num,
  )
  return {
    id,
    area: 'psicotecnicas',
    tipo: 'opcion',
    contexto: `${s.map(num).join('   ')}   ?`,
    enunciado: '¿Qué número sigue?',
    ...ops,
    explicacion,
    fijo: true,
  }
}

function porcentaje(r: Azar, id: string): EjOpcion {
  const tipo = entero(r, 0, 4)
  const base = { id, area: 'psicotecnicas' as const, tipo: 'opcion' as const, fijo: true }
  if (tipo === 0) {
    const precio = entero(r, 4, 40) * 10000
    const p = elegir(r, [10, 15, 20, 25, 30, 40])
    const c = precio - (precio * p) / 100
    return {
      ...base,
      enunciado: `Un artículo cuesta ${pesos(precio)} y tiene ${p} % de descuento. ¿Cuánto pagas?`,
      ...opcionesNumericas(r, c, [(precio * p) / 100, c + precio / 10, c - precio / 10, precio - p * 100, c + precio / 20], pesos),
      explicacion: `El ${p} % de ${pesos(precio)} es ${pesos((precio * p) / 100)}. Réstalo del precio.`,
    }
  }
  if (tipo === 1) {
    const total = entero(r, 2, 12) * 20
    const p = elegir(r, [5, 10, 15, 25, 35, 45, 60, 75])
    const parte = (total * p) / 100
    return {
      ...base,
      enunciado: `De ${num(total)} pedidos, ${num(parte)} llegaron tarde. ¿Qué porcentaje es?`,
      ...opcionesNumericas(r, p, [p + 5, p - 5, p + 10, p - 10, 100 - p], (n) => `${n} %`),
      explicacion: `Divide la parte entre el total: ${num(parte)} ÷ ${num(total)} = ${String(p / 100).replace('.', ',')}, es decir, ${p} %.`,
    }
  }
  if (tipo === 2) {
    const porPersona = entero(r, 4, 15)
    const a = entero(r, 3, 8)
    let b = entero(r, 5, 12)
    if (b === a) b++
    const c = porPersona * b
    return {
      ...base,
      enunciado: `${a} personas empacan ${num(porPersona * a)} cajas por hora. Al mismo ritmo, ¿cuántas empacan ${b} personas?`,
      ...opcionesNumericas(r, c, [c + porPersona, c - porPersona, c + b, porPersona * a + b, c + 10], num),
      explicacion: `Cada persona empaca ${porPersona} cajas por hora. ${porPersona} × ${b} = ${num(c)}.`,
    }
  }
  if (tipo === 3) {
    const prom = entero(r, 12, 40)
    const d1 = entero(r, 1, 9)
    const d2 = entero(r, 1, 9)
    const datos = barajar(r, [prom - d1, prom + d1, prom - d2, prom + d2])
    return {
      ...base,
      enunciado: `Un asesor vendió ${datos.join(', ')} unidades en cuatro semanas. ¿Cuál fue su promedio?`,
      ...opcionesNumericas(r, prom, [prom + 1, prom - 1, prom + 2, prom - 2, prom + 4], num),
      explicacion: `Suma las cuatro semanas (${prom * 4}) y divide entre 4.`,
    }
  }
  const sinIva = entero(r, 2, 30) * 10000
  const c = sinIva * 1.19
  return {
    ...base,
    enunciado: `Un servicio cuesta ${pesos(sinIva)} más IVA del 19 %. ¿Cuál es el total?`,
    ...opcionesNumericas(r, Math.round(c), [Math.round(sinIva * 0.19), Math.round(sinIva * 1.16), sinIva + 19000, Math.round(sinIva * 1.21)], pesos),
    explicacion: `El IVA es ${pesos(Math.round(sinIva * 0.19))}. Súmalo al valor del servicio.`,
  }
}

const FORMAS: Forma[] = ['circulo', 'cuadrado', 'triangulo']
const clave = (c: Celda) => `${c.forma}-${c.cantidad}-${c.relleno}`

function matriz(r: Azar, id: string): EjOpcion {
  const formas = barajar(r, FORMAS)
  const cantidades = barajar(r, [1, 2, 3] as const)
  const rellenos = barajar(r, [0, 1, 2] as const)
  const formaPorFila = r() < 0.5
  const sentido = r() < 0.5 ? 1 : 2
  const celdas: Celda[] = []
  for (let f = 0; f < 3; f++)
    for (let c = 0; c < 3; c++)
      celdas.push({
        forma: formas[formaPorFila ? f : c],
        cantidad: cantidades[formaPorFila ? c : f],
        relleno: rellenos[(f + sentido * c) % 3],
      })
  const buena = celdas[8]
  const otro = <T,>(lista: readonly T[], actual: T) => elegir(r, lista.filter((x) => x !== actual))
  const opciones = new Map<string, Celda>([[clave(buena), buena]])
  while (opciones.size < 4) {
    const cual = entero(r, 0, 3)
    const x: Celda = { ...buena }
    if (cual === 0 || cual === 3) x.forma = otro(FORMAS, buena.forma)
    if (cual === 1 || cual === 3) x.cantidad = otro([1, 2, 3] as const, buena.cantidad)
    if (cual === 2) x.relleno = otro([0, 1, 2] as const, buena.relleno)
    opciones.set(clave(x), x)
  }
  const lista = barajar(r, [...opciones.values()])
  return {
    id,
    area: 'psicotecnicas',
    tipo: 'opcion',
    enunciado: '¿Qué figura completa el cuadro?',
    opciones: ['A', 'B', 'C', 'D'],
    correcta: lista.findIndex((c) => clave(c) === clave(buena)),
    explicacion: `La forma cambia por ${formaPorFila ? 'fila' : 'columna'}, la cantidad por ${formaPorFila ? 'columna' : 'fila'}, y cada relleno aparece una sola vez en cada fila y columna.`,
    figura: { tipo: 'matriz', celdas: celdas.slice(0, 8), opciones: lista },
    fijo: true,
  }
}

const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
const PARECIDOS: Record<string, string> = { B: '8', '8': 'B', S: '5', '5': 'S', Z: '2', '2': 'Z', G: '6', '6': 'G', M: 'N', N: 'M', V: 'U', U: 'V', '1': '7', '7': '1', '3': '8', E: 'F', F: 'E' }

function atencion(r: Azar, id: string): EjOpcion {
  const L = () => elegir(r, [...LETRAS])
  const D = () => String(entero(r, 1, 9))
  const codigo = `${L()}${D()}${L()}-${D()}${D()}${D()}${D()}-${L()}${L()}${D()}`
  const alterar = () => {
    const x = [...codigo]
    const posiciones = x.map((_, i) => i).filter((i) => x[i] !== '-')
    const i = elegir(r, posiciones)
    const j = i + 1
    if (r() < 0.5 && posiciones.includes(j) && x[i] !== x[j]) [x[i], x[j]] = [x[j], x[i]]
    else x[i] = PARECIDOS[x[i]] ?? (/\d/.test(x[i]) ? String((Number(x[i]) % 9) + 1) : elegir(r, [...LETRAS].filter((l) => l !== x[i])))
    return x.join('')
  }
  const opciones = new Set([codigo])
  while (opciones.size < 4) opciones.add(alterar())
  const lista = barajar(r, [...opciones])
  return {
    id,
    area: 'psicotecnicas',
    tipo: 'opcion',
    contexto: codigo,
    enunciado: '¿Cuál código es exactamente igual?',
    opciones: lista,
    correcta: lista.indexOf(codigo),
    explicacion: 'Compara por bloques: primero las letras del inicio, luego los cuatro números y al final el cierre.',
    fijo: true,
  }
}

const GENERADORES = { series: serie, porcentajes: porcentaje, matrices: matriz, atencion }
export type TipoGenerado = keyof typeof GENERADORES

export const generar = (tipo: TipoGenerado, semilla: number): EjOpcion =>
  GENERADORES[tipo](crearAzar(semilla), `g-${tipo}-${semilla}`)

export const TIPOS_GENERADOS = Object.keys(GENERADORES) as TipoGenerado[]
