import { Link } from 'react-router'
import { CitaFuente } from '../componentes/CitaFuente'
import { PaginaGuia } from '../componentes/PaginaGuia'

const ETAPAS = [
  {
    nombre: 'Postulación',
    pasa: 'Envías tu hoja de vida por el Servicio Público de Empleo, la agencia del SENA, tu caja de compensación, un portal o la página de la empresa.',
    haz: 'Ajusta el perfil a cada vacante y guarda una copia del anuncio. A veces lo borran antes de que te llamen.',
    enlace: ['/practicar/ofertas', 'Practicar ofertas y hoja de vida'],
  },
  {
    nombre: 'Llamada inicial',
    pasa: 'Dura unos minutos. Confirman tu interés, disponibilidad y aspiración salarial, y agendan la siguiente cita.',
    haz: 'Si no puedes hablar, pide que te llamen en media hora. Ten a mano el anuncio y tu rango salarial.',
    enlace: ['/guia/salario', 'Calcular mi rango'],
  },
  {
    nombre: 'Entrevista con Talento Humano',
    pasa: 'Entre 45 minutos y una hora. Quieren conocerte, entender tu motivación y evaluar competencias con ejemplos.',
    haz: 'Lleva preparado tu “Háblame de ti” y cuatro historias.',
    enlace: ['/simulador', 'Hacer un simulacro'],
  },
  {
    nombre: 'Pruebas',
    pasa: 'Pueden ser de razonamiento, personalidad, integridad, conocimientos o casos. También se usan pruebas proyectivas, en las que dibujas o interpretas imágenes.',
    haz: 'Practica las de razonamiento. En las de personalidad responde con la verdad: suelen detectar contradicciones.',
    enlace: ['/practicar/psicotecnicas', 'Entrenar psicotécnicas'],
  },
  {
    nombre: 'Dinámica de grupo',
    pasa: 'No siempre la hay. Un grupo resuelve un caso mientras observan cómo te comunicas.',
    haz: 'Aporta una idea, escucha, cuida el tiempo y ayuda a cerrar. No gana quien más habla.',
    enlace: ['/practicar/casos', 'Practicar casos'],
  },
  {
    nombre: 'Entrevista con el jefe',
    pasa: 'Preguntas sobre el trabajo diario y, en algunos cargos, una prueba técnica.',
    haz: 'Lee otra vez las funciones y piensa un ejemplo para cada una. Lleva tus preguntas.',
    enlace: ['/preguntas?tema=cargo', 'Ver preguntas por cargo'],
  },
  {
    nombre: 'Referencias y estudio de seguridad',
    pasa: 'Llaman a tus referencias, verifican estudios y a veces hacen una visita domiciliaria.',
    haz: 'Avísales a tus referencias. Lee la autorización de tratamiento de datos antes de firmarla.',
    enlace: ['/practicar/derechos', 'Practicar derechos'],
  },
  {
    nombre: 'Examen médico y contrato',
    pasa: 'La empresa paga el examen y recibe solo el concepto de aptitud. Después firmas.',
    haz: 'Revisa cargo, salario, tipo de contrato, jornada y período de prueba. Pide una copia.',
    enlace: ['/guia/derechos', 'Leer mis derechos'],
  },
] as const

export function GuiaProceso() {
  return (
    <PaginaGuia
      titulo="Cómo es un proceso de selección"
      intro="Cada empresa arma el suyo y puede saltarse etapas o cambiar el orden. Este es el recorrido más completo."
    >
      <ol className="etapas">
        {ETAPAS.map((e) => (
          <li key={e.nombre}>
            <h2>{e.nombre}</h2>
            <p>{e.pasa}</p>
            <p>
              <strong>Qué hacer:</strong> {e.haz}
            </p>
            <Link to={e.enlace[0]}>{e.enlace[1]}</Link>
          </li>
        ))}
      </ol>
      <section className="citas">
        <CitaFuente id="elempleoPrimera" />
        <CitaFuente id="colombianoPruebas" />
        <CitaFuente id="pulzoPruebas" />
        <CitaFuente id="res1843" />
      </section>
    </PaginaGuia>
  )
}
