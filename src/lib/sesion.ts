import { AREAS } from '../data/catalogos'
import { CASOS } from '../data/ejCasos'
import { DERECHOS } from '../data/ejDerechos'
import { MARCAR, OFERTAS_OPCION } from '../data/ejOfertas'
import { LOGICAS, VERBALES } from '../data/ejPsico'
import { COMPARACIONES, ESCRITURAS } from '../data/ejRespuestas'
import { ORDENAR, STAR_OPCION } from '../data/ejStar'
import { preguntaPorId } from '../data/preguntas'
import type { AreaId, CargoId, Ejercicio, EjOpcion } from '../tipos'
import { type Estado } from './almacen'
import { type Azar, barajar, crearAzar, elegir } from './azar'
import { hoy } from './fechas'
import { generar, TIPOS_GENERADOS, type TipoPsico } from './generadores'

export const FIJOS: Ejercicio[] = [
  ...COMPARACIONES,
  ...ESCRITURAS,
  ...ORDENAR,
  ...STAR_OPCION,
  ...CASOS,
  ...DERECHOS,
  ...MARCAR,
  ...OFERTAS_OPCION,
  ...VERBALES,
  ...LOGICAS,
]

export const fijosDe = (area: AreaId) => FIJOS.filter((e) => e.area === area)

export const POR_TURNO = 6
export const POR_AREA = 8

/** Baraja las opciones para que la correcta no quede siempre en el mismo lugar. */
export function preparar(ej: Ejercicio, r: Azar): Ejercicio {
  if (ej.tipo !== 'opcion' || ej.fijo) return ej
  const orden = barajar(r, ej.opciones.map((_, i) => i))
  return { ...ej, opciones: orden.map((i) => ej.opciones[i]), correcta: orden.indexOf(ej.correcta) }
}

/** Las preguntas escritas de otro cargo o en inglés solo salen si aplican al perfil. */
function aplica(ej: Ejercicio, cargo: CargoId) {
  if (ej.tipo !== 'escribir') return true
  const p = preguntaPorId(ej.preguntaId)
  if (!p || p.categoria === 'ingles') return false
  return !p.cargo || p.cargo === cargo
}

/** Primero lo que toca repasar, después lo nuevo y al final lo que ya va bien. */
function priorizar(lista: Ejercicio[], estado: Estado, r: Azar) {
  const dia = hoy()
  const peso = (e: Ejercicio) => {
    const x = estado.ejercicios[e.id]
    if (!x) return 1
    return x.vence <= dia ? 0 : 2 + x.caja
  }
  return barajar(r, lista).sort((a, b) => peso(a) - peso(b))
}

export function ejercicioPsico(tipo: TipoPsico | undefined, r: Azar): EjOpcion {
  const t = tipo ?? elegir(r, [...TIPOS_GENERADOS, 'verbales', 'logica'] as const)
  if (t === 'verbales') return elegir(r, VERBALES)
  if (t === 'logica') return elegir(r, LOGICAS)
  return generar(t, Math.floor(r() * 2 ** 31))
}

function psicotecnicas(n: number, tipo: TipoPsico | undefined, r: Azar) {
  const vistos = new Map<string, Ejercicio>()
  for (let k = 0; vistos.size < n && k < n * 20; k++) {
    const e = ejercicioPsico(tipo, r)
    vistos.set(e.id, e)
  }
  return [...vistos.values()]
}

/** Limita los ejercicios de escritura, que toman más tiempo. */
function tomar(lista: Ejercicio[], n: number, maxEscribir: number) {
  let escritos = 0
  return lista.filter((e) => e.tipo !== 'escribir' || escritos++ < maxEscribir).slice(0, n)
}

export function sesionDeArea(area: AreaId, estado: Estado, semilla: number, tipo?: TipoPsico): Ejercicio[] {
  const r = crearAzar(semilla)
  const base =
    area === 'psicotecnicas'
      ? psicotecnicas(POR_AREA, tipo, r)
      : tomar(priorizar(fijosDe(area).filter((e) => aplica(e, estado.perfil.cargo)), estado, r), POR_AREA, 2)
  return base.map((e) => preparar(e, r))
}

/** El turno del día: un ejercicio de cada área, con uno solo de escritura al final. */
export function sesionDelDia(estado: Estado, semilla: number): Ejercicio[] {
  const r = crearAzar(semilla)
  const escribeEn: AreaId = r() < 0.5 ? 'respuestas' : 'star'
  const elegidos = AREAS.map(({ id }) => {
    if (id === 'psicotecnicas') return ejercicioPsico(undefined, r)
    const lista = priorizar(fijosDe(id).filter((e) => aplica(e, estado.perfil.cargo)), estado, r)
    return lista.find((e) => (e.tipo === 'escribir') === (id === escribeEn)) ?? lista[0]
  })
  const orden = barajar(r, elegidos).sort((a, b) => Number(a.tipo === 'escribir') - Number(b.tipo === 'escribir'))
  return orden.map((e) => preparar(e, r))
}
