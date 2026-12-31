import type { AreaId, CargoId, CategoriaId, CompetenciaId } from '../tipos'

export interface Area {
  id: AreaId
  nombre: string
  descripcion: string
  /** Token de color de la copia (ver tokens.css). */
  copia: string
}

export const AREAS: Area[] = [
  {
    id: 'respuestas',
    nombre: 'Responder bien',
    descripcion: 'Compara respuestas, elige la que convence y escribe la tuya.',
    copia: 'amarilla',
  },
  {
    id: 'star',
    nombre: 'Contar tu experiencia',
    descripcion: 'Usa el método STAR: situación, tarea, acción y resultado.',
    copia: 'celeste',
  },
  {
    id: 'casos',
    nombre: 'Casos de trabajo',
    descripcion: 'Decide qué hacer con un cliente molesto, un error o un plazo corto.',
    copia: 'verde',
  },
  {
    id: 'derechos',
    nombre: 'Tus derechos',
    descripcion: 'Reconoce qué te pueden preguntar o exigir según la ley colombiana.',
    copia: 'rosada',
  },
  {
    id: 'ofertas',
    nombre: 'Ofertas y hoja de vida',
    descripcion: 'Descubre ofertas falsas y corrige los errores que te descartan.',
    copia: 'durazno',
  },
  {
    id: 'psicotecnicas',
    nombre: 'Pruebas psicotécnicas',
    descripcion: 'Series, figuras, porcentajes, analogías y atención. Siempre hay nuevas.',
    copia: 'lila',
  },
]

export const areaPorId = (id: AreaId) => AREAS.find((a) => a.id === id)!

export const CARGOS: { id: CargoId; nombre: string; ejemplo: string }[] = [
  { id: 'general', nombre: 'Todavía no sé', ejemplo: 'Preguntas que sirven para cualquier primer empleo' },
  { id: 'practica', nombre: 'Práctica o aprendizaje', ejemplo: 'SENA, técnico, tecnólogo o universitario' },
  { id: 'tecnologia', nombre: 'Tecnología', ejemplo: 'Desarrollo, soporte, datos, QA' },
  { id: 'servicio', nombre: 'Servicio al cliente', ejemplo: 'Contact center, recepción, restaurante' },
  { id: 'comercial', nombre: 'Ventas', ejemplo: 'Asesor comercial, almacén, mercadeo' },
  { id: 'administrativo', nombre: 'Administrativo', ejemplo: 'Auxiliar contable, archivo, compras' },
  { id: 'operativo', nombre: 'Logística y producción', ejemplo: 'Bodega, planta, mantenimiento' },
  { id: 'salud', nombre: 'Salud', ejemplo: 'Auxiliar de enfermería, laboratorio, farmacia' },
]

export const nombreCargo = (id: CargoId) => CARGOS.find((c) => c.id === id)?.nombre ?? ''

export const CATEGORIAS: { id: CategoriaId; nombre: string }[] = [
  { id: 'presentacion', nombre: 'Presentación' },
  { id: 'motivacion', nombre: 'Motivación' },
  { id: 'primer-empleo', nombre: 'Primer empleo' },
  { id: 'competencias', nombre: 'Competencias' },
  { id: 'cargo', nombre: 'Según el cargo' },
  { id: 'dificiles', nombre: 'Difíciles' },
  { id: 'salario', nombre: 'Salario y condiciones' },
  { id: 'cierre', nombre: 'Cierre' },
  { id: 'ingles', nombre: 'En inglés' },
]

export const COMPETENCIAS: { id: CompetenciaId; nombre: string; definicion: string }[] = [
  { id: 'equipo', nombre: 'Trabajo en equipo', definicion: 'Trabajas con otros para cumplir una meta común.' },
  { id: 'aprendizaje', nombre: 'Aprendizaje continuo', definicion: 'Te actualizas y aprendes por tu cuenta.' },
  { id: 'resultados', nombre: 'Orientación a resultados', definicion: 'Cumples compromisos con calidad y a tiempo.' },
  { id: 'adaptacion', nombre: 'Adaptación al cambio', definicion: 'Respondes con flexibilidad a lo inesperado.' },
  { id: 'servicio', nombre: 'Servicio', definicion: 'Entiendes y atiendes lo que otra persona necesita.' },
  { id: 'problemas', nombre: 'Solución de problemas', definicion: 'Encuentras la causa y propones una salida.' },
  { id: 'organizacion', nombre: 'Organización', definicion: 'Priorizas y manejas bien tu tiempo.' },
  { id: 'comunicacion', nombre: 'Comunicación', definicion: 'Te haces entender y sabes escuchar.' },
]

export const nombreCompetencia = (id: CompetenciaId) =>
  COMPETENCIAS.find((c) => c.id === id)?.nombre ?? ''
