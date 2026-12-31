export interface Fuente {
  titulo: string
  entidad: string
  url: string
  /** Para qué se usó dentro de la plataforma. */
  uso: string
  tipo: 'norma' | 'dato' | 'guia'
}

/** Fecha en la que se consultaron todas las fuentes. */
export const FECHA_CONSULTA = '31 de diciembre de 2026'

export const FUENTES = {
  cst241a: {
    titulo: 'Ley 2114 de 2021, artículo 3 (artículo 241A del Código Sustantivo del Trabajo)',
    entidad: 'Congreso de la República',
    url: 'https://normograma.mintic.gov.co/mintic/compilacion/docs/ley_2114_2021.htm',
    uso: 'Preguntas sobre planes reproductivos y pruebas de embarazo.',
    tipo: 'norma',
  },
  t365: {
    titulo: 'Sentencia T-365 de 2026',
    entidad: 'Corte Constitucional',
    url: 'https://www.corteconstitucional.gov.co/relatoria/2026/t-365-26.htm',
    uso: 'Embarazo y exámenes médicos dentro del proceso de selección.',
    tipo: 'norma',
  },
  ley2466: {
    titulo: 'Ley 2466 de 2025 (reforma laboral)',
    entidad: 'Congreso de la República',
    url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=260676',
    uso: 'Contrato de aprendizaje, tipos de contrato, jornada y recargos.',
    tipo: 'norma',
  },
  cstPrueba: {
    titulo: 'Código Sustantivo del Trabajo, artículos 76 a 80',
    entidad: 'Secretaría del Senado',
    url: 'http://www.secretariasenado.gov.co/senado/basedoc/codigo_sustantivo_trabajo_pr002.html',
    uso: 'Duración, forma y efectos del período de prueba.',
    tipo: 'norma',
  },
  ley2157: {
    titulo: 'Ley 2157 de 2021, artículo 5',
    entidad: 'Congreso de la República',
    url: 'https://normograma.mintic.gov.co/mintic/compilacion/docs/ley_2157_2021.htm',
    uso: 'Consulta del historial crediticio para decisiones laborales.',
    tipo: 'norma',
  },
  ley1581: {
    titulo: 'Ley 1581 de 2012, artículos 5 y 6',
    entidad: 'Congreso de la República',
    url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981',
    uso: 'Datos sensibles: salud, religión, política, vida sexual y biometría.',
    tipo: 'norma',
  },
  ley931: {
    titulo: 'Ley 931 de 2004',
    entidad: 'Congreso de la República',
    url: 'https://normograma.mintic.gov.co/mintic/compilacion/docs/ley_0931_2004.htm',
    uso: 'Límites de edad en las convocatorias.',
    tipo: 'norma',
  },
  ley1861: {
    titulo: 'Ley 1861 de 2017, artículo 42 (transcrito en la Sentencia C-277 de 2019)',
    entidad: 'Corte Constitucional',
    url: 'https://www.corteconstitucional.gov.co/relatoria/2019/C-277-19.htm',
    uso: 'Libreta militar y acceso al empleo.',
    tipo: 'norma',
  },
  res1843: {
    titulo: 'Resolución 1843 de 2025',
    entidad: 'Ministerio del Trabajo',
    url: 'https://normograma.mintic.gov.co/mintic/compilacion/docs/resolucion_mtra_1843_2025.htm',
    uso: 'Exámenes médicos de ingreso y reserva de la historia clínica.',
    tipo: 'norma',
  },
  vih: {
    titulo: 'Prohíben prueba de embarazo y de VIH como requisito de ingreso a un trabajo',
    entidad: 'Portafolio',
    url: 'https://www.portafolio.co/economia/empleo/prohiben-prueba-de-embarazo-y-de-vih-como-requisito-de-ingreso-laboral-629621',
    uso: 'Prueba de VIH en procesos de selección.',
    tipo: 'guia',
  },
  ley2043: {
    titulo: 'Ley 2043 de 2020',
    entidad: 'Congreso de la República',
    url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=137051',
    uso: 'Reconocimiento de las prácticas como experiencia.',
    tipo: 'norma',
  },
  decreto1072: {
    titulo: 'Decreto 1072 de 2015, artículo 2.2.6.1.2.4 y siguientes',
    entidad: 'Ministerio del Trabajo',
    url: 'https://cancilleria.gov.co/sites/default/files/Normograma/docs/decreto_1072_2015_pr014.htm',
    uso: 'Gratuidad del Servicio Público de Empleo para quien busca trabajo.',
    tipo: 'norma',
  },
  decreto815: {
    titulo: 'Decreto 815 de 2018, artículos 2.2.4.7 y 2.2.4.8',
    entidad: 'Función Pública',
    url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=86304',
    uso: 'Competencias comportamentales que evalúa el Estado.',
    tipo: 'norma',
  },
  salario2027: {
    titulo: 'Decretos 1985 y 1986 de 2026: salario mínimo y auxilio de transporte 2027',
    entidad: 'Actualícese',
    url: 'https://actualicese.com/con-decretos-gobierno-nacional-oficializo-aumento-del-salario-minimo-y-auxilio-de-transporte-para-2027/',
    uso: 'Valores de la calculadora de salario.',
    tipo: 'dato',
  },
  aportes2027: {
    titulo: 'Así quedan los aportes a salud según el salario en 2027',
    entidad: 'El Colombiano',
    url: 'https://www.elcolombiano.com/negocios/aportes-salud-seguridad-social-salario-ley-rescate-MC45122169',
    uso: 'Descuento de salud para empleados e independientes hasta 3 salarios mínimos.',
    tipo: 'dato',
  },
  independientes2027: {
    titulo: 'Cuánto pagarán los independientes de salud y pensión en 2027',
    entidad: 'Noticias RCN',
    url: 'https://www.noticiasrcn.com/economia/salario-minimo-2027-cuanto-pagaran-de-salud-y-pension-los-trabajadores-independientes-1092152',
    uso: 'Base de cotización y aportes en prestación de servicios.',
    tipo: 'dato',
  },
  aportesEmpleado: {
    titulo: 'Aportes a seguridad social',
    entidad: 'Gerencie',
    url: 'https://www.gerencie.com/aportes-a-seguridad-social.html',
    uso: 'Descuentos de salud y pensión del empleado.',
    tipo: 'dato',
  },
  dane: {
    titulo: 'Mercado laboral de la juventud, agosto a octubre de 2026',
    entidad: 'DANE',
    url: 'https://www.dane.gov.co/index.php/estadisticas-por-tema/mercado-laboral/mercado-laboral-de-la-juventud',
    uso: 'Desempleo de jóvenes de 15 a 28 años.',
    tipo: 'dato',
  },
  elempleoPrimera: {
    titulo: 'Consejos para enfrentar tu primera entrevista laboral',
    entidad: 'elempleo.com',
    url: 'https://www.elempleo.com/co/noticias/consejos-profesionales/consejos-para-enfrentar-tu-primera-entrevista-laboral-6193',
    uso: 'Preguntas frecuentes a recién graduados y preparación.',
    tipo: 'guia',
  },
  elempleoDestacar: {
    titulo: 'Cómo destacar en una entrevista de trabajo en Colombia',
    entidad: 'elempleo.com',
    url: 'https://www.elempleo.com/co/noticias/noticias-laborales/como-destacar-en-una-entrevista-de-trabajo-en-colombia-y-superar-otros-candidatos-9095',
    uso: 'Qué valoran quienes seleccionan: resultados, investigación y habilidades humanas.',
    tipo: 'guia',
  },
  portafolio10: {
    titulo: 'Las diez preguntas más frecuentes en una entrevista de trabajo',
    entidad: 'Portafolio',
    url: 'https://www.portafolio.co/economia/empleo/las-diez-preguntas-mas-frecuentes-que-se-hacen-en-una-entrevista-de-trabajo-590370',
    uso: 'Selección de preguntas frecuentes y aspiración salarial.',
    tipo: 'guia',
  },
  colombianoPruebas: {
    titulo: 'Qué es una prueba psicométrica y cómo superarla',
    entidad: 'El Colombiano',
    url: 'https://www.elcolombiano.com/empleos/contenidos/claves-para-superar-las-pruebas-psicometricas-NB27731095',
    uso: 'Tipos de pruebas psicotécnicas y cómo prepararse.',
    tipo: 'guia',
  },
  pulzoPruebas: {
    titulo: 'Qué evalúan en las pruebas psicológicas para conseguir trabajo',
    entidad: 'Pulzo',
    url: 'https://www.pulzo.com/empleo/que-evalua-pruebas-psicologicas-procesos-seleccion-trabajo-PP4511201',
    uso: 'Pruebas de personalidad, proyectivas y dinámicas de grupo.',
    tipo: 'guia',
  },
  ofertasFalsas: {
    titulo: 'Mintrabajo alerta por falsas propuestas de empleo',
    entidad: 'El Heraldo',
    url: 'https://www.elheraldo.co/economia/mintrabajo-alerta-por-falsas-propuestas-de-empleo-773778',
    uso: 'Señales de ofertas de empleo fraudulentas.',
    tipo: 'guia',
  },
} as const satisfies Record<string, Fuente>

export type FuenteId = keyof typeof FUENTES
