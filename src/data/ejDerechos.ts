import type { EjVeredicto } from '../tipos'

const v = (e: Omit<EjVeredicto, 'area' | 'tipo' | 'enunciado'> & { enunciado?: string }): EjVeredicto => ({
  area: 'derechos',
  tipo: 'veredicto',
  enunciado: '¿Pueden hacerlo?',
  ...e,
})

export const DERECHOS: EjVeredicto[] = [
  v({
    id: 'd-hijos',
    contexto: '“¿Piensas tener hijos pronto?”',
    respuesta: 'no',
    explicacion:
      'El artículo 241A del Código Sustantivo del Trabajo prohíbe las preguntas sobre planes reproductivos en las entrevistas laborales. La ley presume que son una práctica discriminatoria.',
    quePuedesDecir: 'Prefiero que hablemos del cargo. Tengo disponibilidad completa para el horario que mencionaron.',
    fuente: 'cst241a',
  }),
  v({
    id: 'd-prueba-embarazo',
    contexto: '“Para seguir en el proceso necesitas traer una prueba de embarazo.” El cargo es de oficina.',
    respuesta: 'no',
    explicacion:
      'No la pueden exigir para entrar ni para quedarte en un trabajo. La única excepción son labores con riesgo para el desarrollo del embarazo, y aun así hace falta tu consentimiento previo.',
    quePuedesDecir: '¿Me pueden enviar por escrito la lista de exámenes de ingreso?',
    fuente: 'cst241a',
  }),
  v({
    id: 'd-examen-oculto',
    contexto: 'En el examen médico de ingreso te preguntan si planificas y luego la empresa te descarta.',
    respuesta: 'no',
    explicacion:
      'La Corte Constitucional estudió un caso así en 2026. Dijo que el examen médico hace parte del proceso de selección, así que la prohibición también aplica ahí, y que la empresa debe demostrar que descartó por razones objetivas.',
    quePuedesDecir: 'Esa pregunta no tiene que ver con mi aptitud para el cargo. Prefiero no responderla.',
    fuente: 't365',
  }),
  v({
    id: 'd-libreta',
    contexto: '“Sin libreta militar no puedes entrar a trabajar.”',
    respuesta: 'no',
    explicacion:
      'Ninguna entidad pública o privada puede exigir que presentes la tarjeta militar para ingresar a un empleo. Ojo: sí debes definir tu situación militar. Quienes fueron declarados no aptos, exentos o superaron la edad máxima tienen 18 meses desde que se vinculan para hacerlo.',
    quePuedesDecir: 'Estoy definiendo mi situación militar. La ley me permite ingresar mientras completo el trámite.',
    fuente: 'ley1861',
  }),
  v({
    id: 'd-datacredito',
    contexto: '“Vimos que estás reportado en una central de riesgo, por eso no seguimos contigo.”',
    respuesta: 'no',
    explicacion:
      'La Ley 2157 de 2021 dice que en ningún caso se puede consultar tu información crediticia para tomar decisiones laborales.',
    quePuedesDecir: '¿La decisión se basó en mi historial de crédito? La ley no permite usarlo para contratar.',
    fuente: 'ley2157',
  }),
  v({
    id: 'd-edad',
    contexto: 'La vacante dice: “Solo personas entre 20 y 28 años”.',
    respuesta: 'no',
    explicacion: 'La Ley 931 de 2004 no permite que las convocatorias públicas o privadas pongan límites de edad. Se pide formación, experiencia o habilidades relacionadas con el cargo.',
    fuente: 'ley931',
  }),
  v({
    id: 'd-examen-pago',
    contexto: '“El examen médico de ingreso cuesta 70.000 y lo pagas tú.”',
    respuesta: 'no',
    explicacion: 'El empleador asume el costo de las evaluaciones médicas laborales y de las pruebas complementarias. Si además te piden consignar a una cuenta personal, puede ser una estafa.',
    quePuedesDecir: 'Entiendo que el examen de ingreso lo asume la empresa. ¿A qué centro médico debo ir?',
    fuente: 'res1843',
  }),
  v({
    id: 'd-historia-clinica',
    contexto: '“Envíanos una copia de tu historia clínica.”',
    respuesta: 'no',
    explicacion: 'La historia clínica es reservada. El médico laboral solo le envía a la empresa el concepto de aptitud, no tus diagnósticos.',
    quePuedesDecir: 'Con gusto me hago el examen ocupacional. Mi historia clínica es reservada.',
    fuente: 'res1843',
  }),
  v({
    id: 'd-vih',
    contexto: '“Entre los exámenes de ingreso hay una prueba de VIH.”',
    respuesta: 'no',
    explicacion: 'La prueba de VIH no puede ser requisito para ingresar a un trabajo.',
    quePuedesDecir: '¿Me pueden enviar por escrito la lista de exámenes y la razón de cada uno?',
    fuente: 'vih',
  }),
  v({
    id: 'd-religion',
    contexto: '“¿Qué religión practicas? ¿Por quién votaste?”',
    respuesta: 'no',
    explicacion:
      'Son datos sensibles. La Ley 1581 prohíbe tratarlos salvo excepciones, como que tú lo autorices de forma explícita. No tienes que contarlo.',
    quePuedesDecir: 'Prefiero mantener ese tema en lo personal. ¿Hay algo del horario que deba tener en cuenta?',
    fuente: 'ley1581',
  }),
  v({
    id: 'd-salario',
    contexto: '“¿Cuál es tu aspiración salarial?”',
    respuesta: 'si',
    explicacion: 'Es una pregunta válida y muy frecuente. Cada cargo tiene un presupuesto. Prepárate con un rango investigado.',
    quePuedesDecir: 'Según lo que investigué para este cargo, busco entre… y… ¿Qué rango tienen contemplado?',
    fuente: 'portafolio10',
  }),
  v({
    id: 'd-prueba-tecnica',
    contexto: '“Antes de decidir, haz esta prueba de Excel de una hora.”',
    respuesta: 'si',
    explicacion: 'Pueden medir lo que el cargo necesita. Desconfía si la “prueba” es trabajo real que van a usar sin contratarte.',
    fuente: 'colombianoPruebas',
  }),
  v({
    id: 'd-semana-gratis',
    contexto: '“Ven una semana sin pago para ver cómo trabajas.”',
    respuesta: 'no',
    explicacion:
      'El período de prueba es la etapa inicial de un contrato de trabajo: se paga, se pacta por escrito y tiene todas las prestaciones.',
    quePuedesDecir: 'Con gusto hago un período de prueba dentro del contrato. ¿Cuándo lo firmaríamos?',
    fuente: 'cstPrueba',
  }),
  v({
    id: 'd-prueba-4-meses',
    contexto: '“El período de prueba es de cuatro meses.”',
    respuesta: 'no',
    explicacion: 'El máximo es de dos meses. Debe estar escrito en el contrato.',
    fuente: 'cstPrueba',
  }),
  v({
    id: 'd-prueba-fijo',
    contexto: 'Contrato a término fijo por seis meses con dos meses de período de prueba.',
    respuesta: 'no',
    explicacion: 'Si el contrato fijo dura menos de un año, la prueba no puede pasar de la quinta parte del tiempo pactado. En seis meses serían 36 días.',
    fuente: 'cstPrueba',
  }),
  v({
    id: 'd-prueba-sin-salud',
    contexto: '“Durante el período de prueba no te afiliamos a salud ni pensión.”',
    respuesta: 'no',
    explicacion: 'Quien está en período de prueba tiene todas las prestaciones desde el primer día.',
    quePuedesDecir: '¿Desde qué fecha quedo afiliado a salud, pensión y riesgos laborales?',
    fuente: 'cstPrueba',
  }),
  v({
    id: 'd-prueba-termina',
    contexto: 'En la tercera semana de prueba, la empresa termina el contrato sin aviso previo.',
    respuesta: 'si',
    explicacion:
      'El período de prueba puede terminarlo cualquiera de las dos partes en cualquier momento y sin aviso. Eso no permite discriminar, y deben pagarte lo trabajado y las prestaciones.',
    fuente: 'cstPrueba',
  }),
  v({
    id: 'd-aprendiz-75',
    contexto: 'Estás en etapa práctica del SENA y te ofrecen el 75 % del salario mínimo.',
    respuesta: 'no',
    explicacion:
      'Desde la Ley 2466 de 2025, el apoyo es de mínimo 75 % del salario mínimo en la etapa lectiva y del 100 % en la etapa práctica de la formación tradicional.',
    fuente: 'ley2466',
  }),
  v({
    id: 'd-aprendiz-lectiva',
    contexto: 'Estás en etapa lectiva del SENA y te ofrecen el 75 % del salario mínimo.',
    respuesta: 'si',
    explicacion: 'Es el mínimo que fija la ley para la etapa lectiva. La empresa puede pagar más. También paga completa tu afiliación a salud y riesgos laborales.',
    fuente: 'ley2466',
  }),
  v({
    id: 'd-practica-experiencia',
    contexto: '“Tus prácticas no cuentan como experiencia laboral.”',
    enunciado: '¿Tienen razón?',
    respuesta: 'no',
    explicacion:
      'La Ley 2043 de 2020 reconoce como experiencia las prácticas, los contratos de aprendizaje, la judicatura y las pasantías hechas para obtener tu título. Pide el certificado a la empresa donde las hiciste.',
    quePuedesDecir: 'Tengo la certificación de mi práctica: seis meses, con funciones y horas.',
    fuente: 'ley2043',
  }),
  v({
    id: 'd-48-horas',
    contexto: '“La jornada es de 48 horas a la semana, sin horas extra.”',
    respuesta: 'no',
    explicacion: 'La jornada máxima ordinaria es de 42 horas a la semana. Lo que pase de ahí, dentro de los límites legales, se paga como trabajo suplementario.',
    fuente: 'ley2466',
  }),
  v({
    id: 'd-discapacidad',
    contexto: '“¿Tienes alguna enfermedad o condición de salud?”',
    respuesta: 'depende',
    explicacion:
      'Tu salud es un dato sensible y tu aptitud la define el médico laboral, no la entrevista. Sí pueden contarte las exigencias del cargo y preguntarte si necesitas algún ajuste para hacerlo.',
    quePuedesDecir: 'Puedo cumplir las funciones que describieron. Lo demás lo reviso con el médico en el examen de ingreso.',
    fuente: 'ley1581',
  }),
  v({
    id: 'd-visita',
    contexto: '“Haremos una visita domiciliaria y revisaremos tus referencias.”',
    respuesta: 'depende',
    explicacion:
      'Para tratar tus datos necesitan tu autorización, y deben decirte para qué los usarán. Pregunta qué van a verificar y quién hace la visita.',
    quePuedesDecir: '¿Qué empresa hace el estudio y me envían la autorización de datos para leerla?',
    fuente: 'ley1581',
  }),
  v({
    id: 'd-cobro-bolsa',
    contexto: 'Una agencia de empleo te cobra por inscribir tu hoja de vida y enviarte a entrevistas.',
    respuesta: 'no',
    explicacion:
      'Los servicios básicos de gestión y colocación del Servicio Público de Empleo son siempre gratuitos para quien busca trabajo. Solo pueden cobrar servicios adicionales distintos.',
    quePuedesDecir: '¿Están autorizados por el Servicio Público de Empleo? El registro es gratuito para mí.',
    fuente: 'decreto1072',
  }),
]
