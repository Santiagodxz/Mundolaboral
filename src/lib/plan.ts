export interface Paso {
  id: string
  titulo: string
  ruta: string
}

/** Ordenados por importancia: si queda poco tiempo, se conservan los primeros. */
const PASOS: (Paso & { prioridad: number })[] = [
  { id: 'hablame', prioridad: 1, titulo: 'Escribe tu respuesta a “Háblame de ti”', ruta: '/preguntas/p-hablame' },
  { id: 'empresa', prioridad: 2, titulo: 'Investiga la empresa y escribe por qué quieres trabajar ahí', ruta: '/preguntas/p-por-que-empresa' },
  { id: 'historias', prioridad: 4, titulo: 'Prepara dos historias con el método STAR', ruta: '/historias' },
  { id: 'psico', prioridad: 6, titulo: 'Entrena pruebas psicotécnicas', ruta: '/practicar/psicotecnicas' },
  { id: 'casos', prioridad: 7, titulo: 'Practica casos de trabajo', ruta: '/practicar/casos' },
  { id: 'derechos', prioridad: 8, titulo: 'Repasa qué te pueden preguntar y qué no', ruta: '/practicar/derechos' },
  { id: 'salario', prioridad: 5, titulo: 'Calcula tu rango salarial', ruta: '/guia/salario' },
  { id: 'simulacro', prioridad: 3, titulo: 'Haz un simulacro completo', ruta: '/simulador' },
  { id: 'lista', prioridad: 0, titulo: 'Alista ruta, ropa y documentos', ruta: '/guia/dia' },
]

/** Reparte los pasos entre hoy y el día anterior a la entrevista. */
export function armarPlan(diasRestantes: number): { dia: number; pasos: Paso[] }[] {
  const dias = Math.max(1, Math.min(diasRestantes, PASOS.length))
  const cupo = Math.min(PASOS.length, dias * 3)
  const elegidos = PASOS.filter((p) => [...PASOS].sort((a, b) => a.prioridad - b.prioridad).slice(0, cupo).includes(p))
  const grupos: Paso[][] = Array.from({ length: dias }, () => [])
  elegidos.forEach((p, i) => grupos[Math.floor((i * dias) / elegidos.length)].push(p))
  // Lo último del plan siempre cae el día antes de la entrevista.
  return grupos.map((pasos, i) => ({ dia: i === dias - 1 ? Math.max(0, diasRestantes - 1) : i, pasos }))
}
