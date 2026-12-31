import type { EjEscribir, EjOpcion } from '../tipos'
import { PREGUNTAS } from './preguntas'

type Fila = [id: string, pregunta: string, correcta: string, otras: string[], explicacion: string]

// La primera opción es la correcta; en pantalla siempre se barajan.
const COMPARAR: Fila[] = [
  [
    'r-hablame',
    'Háblame de ti.',
    'Soy técnica en sistemas. En mi práctica atendí 15 casos diarios de soporte y ahí descubrí que me gusta enseñar mientras resuelvo.',
    [
      'Nací en Ibagué, tengo dos hermanos, estudié en el colegio departamental, me gusta mucho la música y desde pequeña he sido muy juiciosa en la casa.',
      'Soy una persona responsable, honesta, puntual, proactiva y con muchas ganas de salir adelante.',
    ],
    'Conecta lo que sabe hacer con un hecho. Las otras dos podrían ser de cualquier persona.',
  ],
  [
    'r-debilidad',
    '¿Cuál es tu mayor debilidad?',
    'Me costaba delegar. En el último proyecto repartí las tareas por escrito y solo revisé al final.',
    [
      'Que soy demasiado perfeccionista: me quedo hasta tarde revisando todo y me exijo mucho más que los demás.',
      'La verdad no se me ocurre ninguna en este momento.',
    ],
    'Es una debilidad real y muestra qué está haciendo para manejarla. “Perfeccionista” es la respuesta que más oyen.',
  ],
  [
    'r-salario',
    '¿Cuál es tu aspiración salarial?',
    'Según lo que investigué para este cargo, entre 2.000.000 y 2.300.000. ¿Qué rango tienen contemplado?',
    ['Lo que ustedes consideren justo, yo me acomodo.', 'Mínimo 4.000.000, porque la vida está muy cara, pago arriendo, transporte y en mi casa dependen de mí.'],
    'Da un rango con respaldo y abre la conversación. Las otras te dejan sin posición o sin argumento.',
  ],
  [
    'r-empresa',
    '¿Por qué quieres trabajar aquí?',
    'Leí que están llevando sus cursos a zonas rurales. Yo estudié así en Chaparral y sé qué cosas fallan.',
    ['Porque es una empresa líder en su sector, con excelente reputación y muchas oportunidades de crecimiento para jóvenes como yo.', 'Porque me queda cerca de la casa y el horario me sirve.'],
    'Usa un dato de la empresa y una razón propia. La primera alternativa parece copiada de un folleto.',
  ],
  [
    'r-salida',
    '¿Por qué saliste de tu último trabajo?',
    'Terminó el contrato de temporada. Aprendí a manejar caja y ahora busco algo estable.',
    ['Mi jefe era imposible: no sabía mandar, gritaba por todo y al final la mayoría del equipo quería irse.', 'Prefiero no hablar de eso.'],
    'Es breve, verdadera y mira hacia adelante. Hablar mal de un jefe hace pensar que harás lo mismo después.',
  ],
  [
    'r-preguntas',
    '¿Tienes alguna pregunta para nosotros?',
    '¿Qué debería haber logrado la persona de este cargo a los tres meses?',
    ['No, creo que todo quedó muy claro, explicaron muy bien el cargo. Muchas gracias por su tiempo.', '¿Cuántos días de vacaciones dan y desde cuándo se pueden pedir?'],
    'Muestra que ya te imaginas haciendo el trabajo. Los beneficios se preguntan cuando hay una oferta.',
  ],
  [
    'r-experiencia',
    'No tienes experiencia en este cargo.',
    'Es verdad. Lo más parecido es la tienda de mi familia: llevo dos años cuadrando caja y pedidos.',
    ['Sí, pero todo el mundo empezó sin experiencia alguna vez.', 'Aprendo rápido y le pongo toda la actitud, denme la oportunidad.'],
    'Acepta el hecho y ofrece una evidencia cercana. La actitud se demuestra con ejemplos.',
  ],
  [
    'r-presion',
    '¿Trabajas bien bajo presión?',
    'Sí. En parciales trabajaba medio tiempo; hacía un plan por días y no entregué nada tarde ese semestre.',
    ['Sí, de hecho trabajo mejor bajo presión que tranquilo; la adrenalina me ayuda a concentrarme y a rendir más.', 'Sí, claro, no tengo ningún problema con eso.'],
    'Solo una respuesta trae prueba. A una pregunta de sí o no siempre agrégale un ejemplo.',
  ],
  [
    'r-equipo',
    '¿Prefieres trabajar solo o en equipo?',
    'Depende de la tarea: analizo mejor sola y decido mejor con otros. En el proyecto final hicimos justo eso.',
    ['En equipo, porque la unión hace la fuerza.', 'Solo, porque la gente a veces retrasa las cosas y al final me toca terminar lo que los demás dejaron a medias.'],
    'Muestra criterio y un caso. Un refrán o una queja no dicen cómo trabajas.',
  ],
  [
    'r-futuro',
    '¿Dónde te ves en tres años?',
    'Quiero dominar el proceso de nómina y haber terminado la tecnología. Ojalá creciendo aquí mismo.',
    ['Quiero estar en su puesto.', 'No me gusta planear, prefiero vivir el presente.'],
    'Es ambiciosa y posible, y se relaciona con el cargo.',
  ],
  [
    'r-no-se',
    'Te preguntan por un programa que no conoces.',
    'No lo he usado. He trabajado con uno parecido y puedo aprenderlo; ¿para qué lo usan principalmente?',
    ['Sí, lo manejo, aunque hace tiempo no lo uso y de pronto necesitaría un repaso para acordarme de todo.', 'No, ese no lo conozco.'],
    'Dice la verdad y tiende un puente. Si mientes, la prueba práctica lo muestra en cinco minutos.',
  ],
  [
    'r-enteraste',
    '¿Cómo te enteraste de la vacante?',
    'Por la página del Servicio Público de Empleo. Me interesó porque pedían manejo de inventarios.',
    ['Me postulé a varias, no recuerdo bien cuál era esta.', 'Un amigo me dijo que aquí estaban recibiendo gente y que pagaban bien, entonces envié la hoja de vida.'],
    'Nombra el canal y agrega una razón. No recordar la vacante te descarta.',
  ],
  [
    'r-virtual',
    'Se te cae la conexión en plena entrevista virtual. Al volver dices:',
    'Se cayó mi internet, ya estoy con datos del celular. Iba en cómo resolvimos el inventario.',
    ['Uy, qué pena con ustedes, siempre me pasa lo mismo con este internet, qué vergüenza, de verdad discúlpenme.', 'Creo que se les fue el internet a ustedes.'],
    'Explica en una frase y retoma el hilo. Tener un plan B también deja buena impresión.',
  ],
  [
    'r-logro',
    'Cuéntame un logro.',
    'Subí de 6 a 45 los inscritos a un curso de la biblioteca llamando a los vecinos uno por uno.',
    ['Haberme graduado, porque fue un proceso muy bonito.', 'Logré mejorar mucho las cosas en mi práctica y todos quedaron muy contentos con mi trabajo y mi actitud.'],
    'Tiene un antes, un después y una acción propia. “Mejoré mucho” no se puede comprobar.',
  ],
  [
    'r-silencio',
    'Te hacen una pregunta y te quedas en blanco. ¿Qué haces?',
    'Digo “déjeme pensarlo un momento”, respiro y elijo un ejemplo.',
    ['Empiezo a hablar de inmediato, aunque no tenga clara la respuesta, para que no se note.', 'Pido que pasen a la siguiente pregunta.'],
    'Una pausa de cinco segundos es normal. Hablar sin rumbo se nota más que el silencio.',
  ],
  [
    'r-correo',
    'Al día siguiente de la entrevista escribes:',
    'Gracias por su tiempo ayer. Me quedó gustando el reto de la nueva bodega. Quedo atenta a los siguientes pasos.',
    ['Buenas, ¿ya saben si quedé?', 'Quedo a la espera de una pronta y positiva respuesta a mi solicitud, agradeciendo de antemano la atención prestada a la presente.'],
    'Agradece, recuerda algo específico y es breve. La última es correcta, pero no dice nada tuyo.',
  ],
  [
    'r-contrato',
    'Te ofrecen el cargo por teléfono y te piden responder ya.',
    'Muchas gracias, me interesa. ¿Me envían la oferta por escrito y les confirmo mañana antes del mediodía?',
    ['Sí, acepto de una vez, muchas gracias por la oportunidad. ¿Cuándo empiezo y qué documentos tengo que llevar?', 'Lo voy a pensar y yo los llamo.'],
    'Muestra interés, pide las condiciones por escrito y da un plazo claro.',
  ],
  [
    'r-nosotros',
    '¿Cuál fue tu aporte en ese proyecto?',
    'El equipo hizo la aplicación; yo me encargué de las pruebas y encontré 23 fallas antes de entregar.',
    ['Hicimos la aplicación entre todos, fue un trabajo muy unido.', 'Yo hice prácticamente todo porque los demás no ayudaban.'],
    'Reconoce al equipo y aclara su parte. Las otras te esconden o te muestran difícil.',
  ],
  [
    'r-redes',
    'Antes de la entrevista, ¿qué revisas de ti en internet?',
    'Que mi LinkedIn coincida con la hoja de vida y que lo público en mis redes no me dé pena.',
    ['Nada, mis redes son mi vida privada.', 'Borro todas mis redes sociales la noche anterior para que la empresa no pueda encontrar nada mío.'],
    'Quien selecciona puede buscarte. Que las fechas y cargos coincidan evita dudas.',
  ],
  [
    'r-en-pardon',
    'En una entrevista en inglés no entendiste la pregunta. Dices:',
    'Could you repeat the question, please? I want to make sure I understood.',
    ['Yes, yes, of course.', 'Sorry, my English is very bad, I studied a long time ago and I am very nervous today.'],
    'Pedir que repitan es normal, incluso entre hablantes nativos. Disculparte por tu inglés te resta puntos.',
  ],
]

export const COMPARACIONES: EjOpcion[] = COMPARAR.map(([id, pregunta, correcta, otras, explicacion]) => ({
  id,
  area: 'respuestas',
  tipo: 'opcion',
  contexto: pregunta,
  enunciado: '¿Cuál respuesta convence más?',
  opciones: [correcta, ...otras],
  correcta: 0,
  explicacion,
}))

/** Cada pregunta del banco también se practica escribiendo. */
export const ESCRITURAS: EjEscribir[] = PREGUNTAS.map((p) => ({
  id: `e-${p.id}`,
  area: p.categoria === 'competencias' ? 'star' : 'respuestas',
  tipo: 'escribir',
  enunciado: p.texto,
  preguntaId: p.id,
}))
