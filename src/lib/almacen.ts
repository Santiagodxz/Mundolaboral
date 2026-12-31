import { useSyncExternalStore } from 'react'
import type { AreaId, CargoId, Historia, Simulacion } from '../tipos'
import { hoy, sumarDias } from './fechas'

export interface Repaso {
  caja: number
  vence: string
  intentos: number
  aciertos: number
}

export interface Estado {
  version: 1
  perfil: { nombre: string; cargo: CargoId; fecha: string }
  ejercicios: Record<string, Repaso>
  areas: Partial<Record<AreaId, { intentos: number; aciertos: number }>>
  /** Ejercicios hechos por día. */
  dias: Record<string, number>
  turnos: number
  /** Último día en que se completó el turno del día. */
  turnoHecho: string
  historias: Historia[]
  respuestas: Record<string, string>
  simulaciones: Simulacion[]
  plan: string[]
  lista: string[]
  recordReto: number
}

const CLAVE = 'mundolaboral'

export const ESTADO_INICIAL: Estado = {
  version: 1,
  perfil: { nombre: '', cargo: 'general', fecha: '' },
  ejercicios: {},
  areas: {},
  dias: {},
  turnos: 0,
  turnoHecho: '',
  historias: [],
  respuestas: {},
  simulaciones: [],
  plan: [],
  lista: [],
  recordReto: 0,
}

const esObjeto = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)

/** Acepta datos guardados o importados y completa lo que falte. Devuelve null si no son nuestros. */
export function interpretar(texto: string): Estado | null {
  try {
    const d: unknown = JSON.parse(texto)
    if (!esObjeto(d) || d.version !== 1) return null
    const r = { ...ESTADO_INICIAL } as Record<string, unknown>
    for (const [k, base] of Object.entries(ESTADO_INICIAL)) {
      const v = d[k]
      if (Array.isArray(base) ? Array.isArray(v) : esObjeto(base) ? esObjeto(v) : typeof v === typeof base) r[k] = v
    }
    r.perfil = { ...ESTADO_INICIAL.perfil, ...(r.perfil as object) }
    return r as unknown as Estado
  } catch {
    return null
  }
}

function leer(): Estado {
  try {
    const guardado = localStorage.getItem(CLAVE)
    return (guardado && interpretar(guardado)) || ESTADO_INICIAL
  } catch {
    return ESTADO_INICIAL
  }
}

let estado = leer()
const oyentes = new Set<() => void>()
const avisar = () => oyentes.forEach((f) => f())

if (typeof window !== 'undefined')
  window.addEventListener('storage', (e) => {
    if (e.key !== CLAVE) return
    estado = leer()
    avisar()
  })

export const obtener = () => estado

export function actualizar(cambio: (e: Estado) => Estado) {
  estado = cambio(estado)
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado))
  } catch {
    // Sin almacenamiento (modo privado o lleno) la sesión sigue funcionando en memoria.
  }
  avisar()
}

export const usarEstado = () =>
  useSyncExternalStore(
    (f) => {
      oyentes.add(f)
      return () => oyentes.delete(f)
    },
    obtener,
    obtener,
  )

/** Días hasta el siguiente repaso según cuántas veces seguidas se ha acertado. */
const INTERVALOS = [0, 1, 3, 7, 16, 30]
export const CAJA_DOMINADA = 2

export function repasar(previo: Repaso | undefined, acierto: boolean, dia = hoy()): Repaso {
  const caja = acierto ? Math.min((previo?.caja ?? 0) + 1, INTERVALOS.length - 1) : 0
  return {
    caja,
    vence: sumarDias(dia, INTERVALOS[caja]),
    intentos: (previo?.intentos ?? 0) + 1,
    aciertos: (previo?.aciertos ?? 0) + (acierto ? 1 : 0),
  }
}

const generado = (id: string) => id.startsWith('g-')

export function registrar(id: string, area: AreaId, acierto: boolean) {
  const dia = hoy()
  actualizar((e) => {
    const a = e.areas[area] ?? { intentos: 0, aciertos: 0 }
    return {
      ...e,
      // Los ejercicios generados no se repiten: solo cuentan para el área.
      ejercicios: generado(id) ? e.ejercicios : { ...e.ejercicios, [id]: repasar(e.ejercicios[id], acierto, dia) },
      areas: { ...e.areas, [area]: { intentos: a.intentos + 1, aciertos: a.aciertos + (acierto ? 1 : 0) } },
      dias: { ...e.dias, [dia]: (e.dias[dia] ?? 0) + 1 },
    }
  })
}
