import type { FuenteId } from './data/fuentes'

export type AreaId = 'respuestas' | 'star' | 'casos' | 'derechos' | 'ofertas' | 'psicotecnicas'

export type CargoId =
  | 'practica'
  | 'tecnologia'
  | 'servicio'
  | 'comercial'
  | 'administrativo'
  | 'operativo'
  | 'salud'
  | 'general'

export type CategoriaId =
  | 'presentacion'
  | 'motivacion'
  | 'competencias'
  | 'primer-empleo'
  | 'dificiles'
  | 'salario'
  | 'cierre'
  | 'cargo'
  | 'ingles'

export interface Pregunta {
  id: string
  categoria: CategoriaId
  texto: string
  /** Qué quiere saber quien pregunta. */
  buscan: string
  /** Pasos para armar la respuesta. */
  guia: string[]
  ejemplo: string
  evita: string
  competencia?: CompetenciaId
  cargo?: CargoId
}

export type CompetenciaId =
  | 'equipo'
  | 'aprendizaje'
  | 'resultados'
  | 'adaptacion'
  | 'servicio'
  | 'problemas'
  | 'organizacion'
  | 'comunicacion'

interface EjercicioBase {
  id: string
  area: AreaId
  enunciado: string
  contexto?: string
  fuente?: FuenteId
}

export interface EjOpcion extends EjercicioBase {
  tipo: 'opcion'
  opciones: string[]
  /** Índice de la opción correcta. */
  correcta: number
  explicacion: string
  figura?: Figura
  /** Las opciones numéricas u ordenadas no se barajan. */
  fijo?: boolean
}

export interface EjVeredicto extends EjercicioBase {
  tipo: 'veredicto'
  respuesta: 'si' | 'no' | 'depende'
  explicacion: string
  quePuedesDecir?: string
}

export interface EjMarcar extends EjercicioBase {
  tipo: 'marcar'
  documento: string
  /** Fragmentos en orden de lectura; los que tienen alerta son los que hay que marcar. */
  fragmentos: { texto: string; alerta?: string }[]
  cierre: string
}

export interface EjOrdenar extends EjercicioBase {
  tipo: 'ordenar'
  partes: { etiqueta: string; texto: string }[]
  explicacion: string
}

export interface EjEscribir extends EjercicioBase {
  tipo: 'escribir'
  preguntaId: string
}

export type Ejercicio = EjOpcion | EjVeredicto | EjMarcar | EjOrdenar | EjEscribir

export type Forma = 'circulo' | 'cuadrado' | 'triangulo'
export interface Celda {
  forma: Forma
  cantidad: 1 | 2 | 3
  relleno: 0 | 1 | 2
}
export interface Figura {
  tipo: 'matriz'
  celdas: Celda[]
  opciones: Celda[]
}

export interface Historia {
  id: string
  titulo: string
  competencias: CompetenciaId[]
  situacion: string
  tarea: string
  accion: string
  resultado: string
}

export interface TurnoSimulado {
  preguntaId: string
  respuesta: string
  repregunta?: string
  respuestaRepregunta?: string
  segundos: number
  hablada: boolean
}

export interface Simulacion {
  id: string
  fecha: string
  cargo: CargoId
  entrevistador: string
  turnos: TurnoSimulado[]
}
