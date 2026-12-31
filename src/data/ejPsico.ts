import type { EjOpcion } from '../tipos'

type Fila = [id: string, enunciado: string, correcta: string, otras: string[], explicacion: string]

const ANALOGIAS: Fila[] = [
  ['a-1', 'Médico es a hospital como profesor es a…', 'colegio', ['alumno', 'libro', 'tablero'], 'La relación es persona y lugar donde trabaja.'],
  ['a-2', 'Llave es a cerradura como contraseña es a…', 'cuenta', ['teclado', 'letra', 'internet'], 'Una da acceso a la otra.'],
  ['a-3', 'Factura es a venta como recibo de nómina es a…', 'salario', ['empleado', 'contrato', 'empresa'], 'Es el documento que respalda un pago.'],
  ['a-4', 'Causa es a efecto como error es a…', 'consecuencia', ['culpa', 'duda', 'solución'], 'Lo primero produce lo segundo.'],
  ['a-5', 'Capitán es a barco como gerente es a…', 'empresa', ['oficina', 'socio', 'ventas'], 'Quien dirige y lo que dirige.'],
  ['a-6', 'Termómetro es a temperatura como báscula es a…', 'peso', ['kilo', 'metal', 'altura'], 'Instrumento y lo que mide. El kilo es la unidad.'],
  ['a-7', 'Escaso es a abundante como lento es a…', 'rápido', ['tortuga', 'demorado', 'paso'], 'Son contrarios.'],
  ['a-8', 'Semilla es a árbol como borrador es a…', 'informe', ['lápiz', 'papel', 'error'], 'Es la primera etapa de algo que se desarrolla.'],
  ['a-9', 'Puntual es a hora como preciso es a…', 'dato', ['reloj', 'rápido', 'persona'], 'La cualidad se aplica a lo que debe coincidir.'],
  ['a-10', 'Hambre es a comer como curiosidad es a…', 'preguntar', ['saber', 'gato', 'interés'], 'La necesidad y la acción que la resuelve.'],
  ['a-11', 'Capítulo es a libro como etapa es a…', 'proceso', ['tiempo', 'inicio', 'plan'], 'La parte y el todo.'],
  ['a-12', 'Ruido es a silencio como desorden es a…', 'organización', ['caos', 'limpieza', 'problema'], 'Son opuestos. Limpieza se parece, pero su contrario es la suciedad.'],
  ['a-13', 'Bodega es a mercancía como archivo es a…', 'documentos', ['oficina', 'cajón', 'secretaria'], 'Lugar y lo que guarda.'],
  ['a-14', 'Arquitecto es a plano como programador es a…', 'código', ['computador', 'pantalla', 'empresa'], 'Profesional y lo que produce para construir algo.'],
  ['a-15', 'Prevenir es a accidente como revisar es a…', 'error', ['documento', 'tiempo', 'jefe'], 'La acción evita el resultado negativo.'],
]

const LOGICA: Fila[] = [
  ['l-1', 'Todos los auxiliares hacen inducción. Camila es auxiliar. Entonces…', 'Camila hace inducción', ['Todos los que hacen inducción son auxiliares', 'Camila ya terminó la inducción', 'No se puede saber'], 'Si todos la hacen y ella es una de ellos, también la hace. Nada dice que ya la terminó.'],
  ['l-2', 'Algunos vendedores hablan inglés. Todos los que hablan inglés viajan. Entonces…', 'Algunos vendedores viajan', ['Todos los vendedores viajan', 'Ningún vendedor viaja', 'Solo los vendedores viajan'], 'Los vendedores que hablan inglés viajan. De los demás no sabemos.'],
  ['l-3', 'Juan llegó antes que Ana. Ana llegó antes que Luis. Marta llegó después de Luis. ¿Quién llegó de tercero?', 'Luis', ['Ana', 'Marta', 'Juan'], 'El orden es Juan, Ana, Luis, Marta.'],
  ['l-4', 'Si llueve, el despacho se retrasa. Hoy el despacho no se retrasó. Entonces…', 'Hoy no llovió', ['Hoy llovió', 'Mañana va a llover', 'No se puede saber'], 'Si hubiera llovido, se habría retrasado.'],
  ['l-5', 'Si llueve, el despacho se retrasa. Hoy el despacho se retrasó. Entonces…', 'No se puede saber si llovió', ['Hoy llovió', 'Hoy no llovió', 'Siempre llueve'], 'Pudo retrasarse por otra causa. Es la trampa más común de estas pruebas.'],
  ['l-6', 'Cinco personas se dan la mano una vez entre todas. ¿Cuántos saludos hay?', '10', ['20', '5', '25'], 'Cada una saluda a cuatro: 5 × 4 = 20, pero cada saludo se contó dos veces.'],
  ['l-7', 'Una reunión empezó a las 9:45 y duró 1 hora y 50 minutos. ¿A qué hora terminó?', '11:35', ['11:25', '10:95', '11:45'], '9:45 más una hora son 10:45; más 50 minutos, 11:35.'],
  ['l-8', 'Pedro es más alto que Sara. Sara es más baja que Luis. ¿Quién es el más alto?', 'No se puede saber', ['Pedro', 'Luis', 'Sara'], 'Los dos son más altos que Sara, pero no los comparan entre ellos.'],
  ['l-9', 'Hoy es miércoles. ¿Qué día será dentro de 10 días?', 'Sábado', ['Viernes', 'Domingo', 'Miércoles'], 'Siete días después vuelve a ser miércoles; tres más, sábado.'],
  ['l-10', 'Tres máquinas hacen 3 piezas en 3 minutos. ¿Cuánto tardan 6 máquinas en hacer 6 piezas?', '3 minutos', ['6 minutos', '12 minutos', '2 minutos'], 'Cada máquina hace una pieza en 3 minutos, así que trabajan en paralelo.'],
  ['l-11', 'Ningún contrato vencido se paga. Este contrato se pagó. Entonces…', 'Este contrato no estaba vencido', ['Este contrato estaba vencido', 'Se pagó por error', 'No se puede saber'], 'Si estuviera vencido, no se habría pagado.'],
  ['l-12', 'En una fila, Diana es la séptima empezando por adelante y la quinta empezando por atrás. ¿Cuántas personas hay?', '11', ['12', '13', '10'], '7 + 5 = 12, y se resta 1 porque Diana se contó dos veces.'],
]

const armar = (filas: Fila[]): EjOpcion[] =>
  filas.map(([id, enunciado, correcta, otras, explicacion]) => ({
    id,
    area: 'psicotecnicas',
    tipo: 'opcion',
    enunciado,
    opciones: [correcta, ...otras],
    correcta: 0,
    explicacion,
  }))

export const VERBALES = armar(ANALOGIAS)
export const LOGICAS = armar(LOGICA)
