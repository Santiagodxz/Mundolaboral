import { Link } from 'react-router'
import { CitaFuente } from '../componentes/CitaFuente'
import { PaginaGuia } from '../componentes/PaginaGuia'
import type { FuenteId } from '../data/fuentes'

interface Regla {
  titulo: string
  texto: string
  fuente: FuenteId
}

const BLOQUES: { nombre: string; reglas: Regla[] }[] = [
  {
    nombre: 'En la entrevista',
    reglas: [
      {
        titulo: 'No te pueden preguntar si planeas tener hijos',
        texto: 'Las preguntas sobre planes reproductivos están prohibidas en las entrevistas laborales y se presumen discriminatorias. La multa puede llegar a 2.455 UVT.',
        fuente: 'cst241a',
      },
      {
        titulo: 'Tu religión, política, salud y vida sexual son datos sensibles',
        texto: 'Solo se pueden tratar en casos excepcionales, como con tu autorización explícita. Puedes decir que prefieres no responder.',
        fuente: 'ley1581',
      },
      {
        titulo: 'La edad no es un requisito',
        texto: 'Las convocatorias públicas y privadas no pueden poner límites de edad.',
        fuente: 'ley931',
      },
    ],
  },
  {
    nombre: 'Documentos y exámenes',
    reglas: [
      {
        titulo: 'La libreta militar no puede ser requisito de ingreso',
        texto:
          'No pueden exigir que la presentes para entrar a un empleo. Definir tu situación militar sí sigue siendo tu obligación: si te declararon no apto, exento o superaste la edad máxima, tienes 18 meses desde la vinculación.',
        fuente: 'ley1861',
      },
      {
        titulo: 'Tu historial de crédito no cuenta',
        texto: 'En ningún caso se puede consultar para tomar decisiones laborales.',
        fuente: 'ley2157',
      },
      {
        titulo: 'La empresa paga el examen médico',
        texto: 'También las pruebas complementarias. Solo recibe el concepto de aptitud, nunca tu historia clínica.',
        fuente: 'res1843',
      },
      {
        titulo: 'No hay prueba de embarazo obligatoria',
        texto: 'Solo se puede pedir con tu consentimiento cuando el trabajo tiene riesgos para el embarazo. En 2026 la Corte Constitucional protegió a una aspirante descartada después de un examen de ingreso.',
        fuente: 't365',
      },
    ],
  },
  {
    nombre: 'Período de prueba y jornada',
    reglas: [
      {
        titulo: 'Máximo dos meses, por escrito y con pago',
        texto: 'En contratos fijos de menos de un año no puede pasar de la quinta parte del tiempo pactado. Tienes todas las prestaciones desde el primer día.',
        fuente: 'cstPrueba',
      },
      {
        titulo: 'La jornada máxima es de 42 horas semanales',
        texto: 'El trabajo nocturno empieza a las 7:00 p. m. El recargo por trabajar en tu día de descanso obligatorio es del 90 % desde julio de 2026 y del 100 % desde julio de 2027.',
        fuente: 'ley2466',
      },
      {
        titulo: 'El contrato a término indefinido es la regla',
        texto: 'El contrato a término fijo debe constar por escrito y no puede durar más de cuatro años.',
        fuente: 'ley2466',
      },
    ],
  },
  {
    nombre: 'Aprendices y practicantes',
    reglas: [
      {
        titulo: 'El contrato de aprendizaje es laboral',
        texto:
          'Recibes mínimo el 75 % del salario mínimo en etapa lectiva y el 100 % en etapa práctica. Si eres universitario, no puede ser menor a un salario mínimo. En la etapa práctica tienes prestaciones.',
        fuente: 'ley2466',
      },
      {
        titulo: 'Tu práctica cuenta como experiencia',
        texto: 'También la pasantía, la judicatura y el contrato de aprendizaje. Pide el certificado con fechas y funciones.',
        fuente: 'ley2043',
      },
    ],
  },
  {
    nombre: 'Al buscar trabajo',
    reglas: [
      {
        titulo: 'Buscar empleo no se paga',
        texto: 'Los servicios básicos de las agencias autorizadas del Servicio Público de Empleo son siempre gratuitos para quien busca trabajo.',
        fuente: 'decreto1072',
      },
    ],
  },
]

export function GuiaDerechos() {
  return (
    <PaginaGuia
      titulo="Tus derechos al buscar trabajo"
      intro="Conocerlos te ayuda a responder con calma. Si algo te parece injusto, puedes pedir orientación en el Ministerio del Trabajo."
    >
      <Link to="/practicar/derechos" className="boton">
        Practicar estos casos
      </Link>
      {BLOQUES.map((b) => (
        <section key={b.nombre}>
          <h2>{b.nombre}</h2>
          <div className="reglas">
            {b.reglas.map((r) => (
              <article key={r.titulo}>
                <h3>{r.titulo}</h3>
                <p>{r.texto}</p>
                <CitaFuente id={r.fuente} />
              </article>
            ))}
          </div>
        </section>
      ))}
    </PaginaGuia>
  )
}
