import { Link } from 'react-router'
import { CitaFuente } from '../componentes/CitaFuente'

const GUIAS = [
  { a: '/guia/proceso', titulo: 'Cómo es un proceso de selección', texto: 'Las etapas, de la postulación al contrato, y qué hacer en cada una.' },
  { a: '/guia/derechos', titulo: 'Tus derechos al buscar trabajo', texto: 'Qué no te pueden pedir, reglas del período de prueba y del contrato de aprendizaje.' },
  { a: '/guia/salario', titulo: 'Calculadora de salario 2027', texto: 'Cuánto te llega de verdad con contrato laboral y con prestación de servicios.' },
  { a: '/guia/dia', titulo: 'El día de la entrevista', texto: 'Lista para no olvidar nada, presencial o virtual, y el mensaje de seguimiento.' },
  { a: '/historias', titulo: 'Mis historias', texto: 'Prepara y guarda tus ejemplos con el método STAR.' },
  { a: '/guia/fuentes', titulo: 'Fuentes', texto: 'Leyes, decretos, sentencias y guías colombianas en las que se basa el contenido.' },
]

export function Guia() {
  return (
    <div className="pagina pagina-lectura">
      <header className="titulo">
        <h1>Guía</h1>
        <p>Lo que conviene saber antes de sentarte frente a una empresa.</p>
      </header>
      <ul className="indice">
        {GUIAS.map((g) => (
          <li key={g.a}>
            <Link to={g.a}>
              <h2>{g.titulo}</h2>
              <p>{g.texto}</p>
            </Link>
          </li>
        ))}
      </ul>
      <aside className="dato">
        <p>
          Si te está costando, no eres solo tú: entre agosto y octubre de 2026 el desempleo de los jóvenes de 15 a 28 años fue de{' '}
          <strong>15,5 %</strong>. Prepararte es la parte que sí controlas.
        </p>
        <CitaFuente id="dane" />
      </aside>
    </div>
  )
}
