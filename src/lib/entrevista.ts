import { PREGUNTAS } from '../data/preguntas'
import type { CargoId, CategoriaId, Pregunta } from '../tipos'
import { barajar, crearAzar } from './azar'

export type EntrevistadorId = 'talento' | 'jefe' | 'bilingue'

export const ENTREVISTADORES: {
  id: EntrevistadorId
  nombre: string
  rol: string
  descripcion: string
  idioma: 'es-CO' | 'en-US'
}[] = [
  { id: 'talento', nombre: 'Marcela Ríos', rol: 'Talento Humano', descripcion: 'Quiere conocerte y saber si encajas con el equipo.', idioma: 'es-CO' },
  { id: 'jefe', nombre: 'Jorge Cárdenas', rol: 'Jefe del área', descripcion: 'Va al grano: qué sabes hacer y cómo resuelves.', idioma: 'es-CO' },
  { id: 'bilingue', nombre: 'Paula Mejía', rol: 'Entrevista en inglés', descripcion: 'Preguntas en inglés, como en contact center y tecnología.', idioma: 'en-US' },
]

export const DURACIONES = [
  { preguntas: 4, nombre: 'Corta', detalle: '4 preguntas' },
  { preguntas: 8, nombre: 'Completa', detalle: '8 preguntas' },
] as const

const GUIONES: Record<Exclude<EntrevistadorId, 'bilingue'>, Record<4 | 8, CategoriaId[]>> = {
  talento: {
    4: ['presentacion', 'motivacion', 'competencias', 'cierre'],
    8: ['presentacion', 'motivacion', 'primer-empleo', 'competencias', 'competencias', 'dificiles', 'salario', 'cierre'],
  },
  jefe: {
    4: ['presentacion', 'cargo', 'competencias', 'cierre'],
    8: ['presentacion', 'cargo', 'competencias', 'cargo', 'competencias', 'dificiles', 'salario', 'cierre'],
  },
}

export function armarEntrevista(quien: EntrevistadorId, cargo: CargoId, cantidad: 4 | 8, semilla: number): Pregunta[] {
  const r = crearAzar(semilla)
  if (quien === 'bilingue') {
    const ingles = PREGUNTAS.filter((p) => p.categoria === 'ingles')
    const [primera, ...resto] = ingles
    return [primera, ...barajar(r, resto)].slice(0, cantidad)
  }
  const usadas = new Set<string>()
  const sacar = (categoria: CategoriaId) => {
    let candidatas = PREGUNTAS.filter((p) => p.categoria === categoria && !usadas.has(p.id))
    if (categoria === 'cargo') {
      candidatas = candidatas.filter((p) => p.cargo === cargo)
      // Sin preguntas propias del cargo, se usa una de competencias.
      if (!candidatas.length) candidatas = PREGUNTAS.filter((p) => p.categoria === 'competencias' && !usadas.has(p.id))
    }
    // Toda entrevista abre con la misma pregunta y cierra con la ronda de preguntas.
    const fija = categoria === 'presentacion' ? 'p-hablame' : categoria === 'cierre' ? 'p-preguntas-tuyas' : ''
    const p = candidatas.find((x) => x.id === fija) ?? barajar(r, candidatas)[0]
    usadas.add(p.id)
    return p
  }
  return GUIONES[quien][cantidad].map(sacar)
}

/** Las preguntas de competencias y las de resolver piden una historia. */
export const pideHistoria = (p: Pregunta) =>
  p.categoria === 'competencias' || ['p-en-repeat', 'p-tec-proyecto', 'p-materia-dificil'].includes(p.id)
