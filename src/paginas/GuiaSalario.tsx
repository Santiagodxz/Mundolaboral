import { useState } from 'react'
import { Link } from 'react-router'
import { CitaFuente } from '../componentes/CitaFuente'
import { PaginaGuia } from '../componentes/PaginaGuia'
import { calcularEmpleado, calcularIndependiente, honorariosEquivalentes, PARAMETROS, pesos, SALARIO_MAXIMO } from '../lib/salario'

export function GuiaSalario() {
  const [valor, setValor] = useState('2200000')
  const salario = Number(valor)
  const { smmlv, anio } = PARAMETROS
  const aviso =
    salario > SALARIO_MAXIMO
      ? `Por encima de ${pesos(SALARIO_MAXIMO)} (3 salarios mínimos) cambian las tarifas de salud en ${anio} y esta calculadora no aplica.`
      : salario < smmlv
        ? `Está por debajo del salario mínimo de ${anio} para jornada completa: ${pesos(smmlv)}.`
        : ''
  const e = calcularEmpleado(salario)
  const i = calcularIndependiente(salario)

  return (
    <PaginaGuia
      titulo={`Calculadora de salario ${anio}`}
      intro="Escribe el valor que te ofrecen y compara cuánto te llega con cada tipo de contrato."
    >
      <label className="casilla casilla-valor">
        <span>Valor mensual ofrecido</span>
        <span className="valor">
          $
          <input
            type="text"
            inputMode="numeric"
            aria-describedby="aviso-salario"
            value={valor ? Number(valor).toLocaleString('es-CO') : ''}
            onChange={(ev) => setValor(ev.target.value.replace(/\D/g, '').slice(0, 9))}
          />
        </span>
      </label>
      <p id="aviso-salario" role="status" className={aviso ? 'aviso' : 'oculto'}>
        {aviso}
      </p>

      {!aviso && (
        <>
          <div className="comparar">
            <section className="hoja">
              <h2>Contrato laboral</h2>
              <p className="comparar-total">{pesos(e.neto)}</p>
              <p className="nota">te llega cada mes</p>
              <dl className="cuentas">
                <Cuenta n="Salario" v={salario} />
                <Cuenta n="Auxilio de transporte" v={e.transporte} />
                <Cuenta n="Salud, 4 %" v={-e.salud} />
                <Cuenta n="Pensión, 4 %" v={-e.pension} />
              </dl>
              <p>
                Además, por un año completo recibes cerca de <strong>{pesos(e.prestacionesAnio)}</strong> entre prima y cesantías, y tienes
                vacaciones pagadas.
              </p>
            </section>
            <section className="hoja">
              <h2>Prestación de servicios</h2>
              <p className="comparar-total">{pesos(i.neto)}</p>
              <p className="nota">te queda cada mes</p>
              <dl className="cuentas">
                <Cuenta n="Honorarios" v={salario} />
                <Cuenta n="Salud, 12,5 %" v={-i.salud} />
                <Cuenta n="Pensión, 16 %" v={-i.pension} />
                <Cuenta n="Riesgos laborales, nivel I" v={-i.arl} />
              </dl>
              <p>
                Los aportes se calculan sobre el 40 % de los honorarios, mínimo sobre un salario mínimo. No hay prima, cesantías ni vacaciones.
              </p>
            </section>
          </div>
          <p className="destacado">
            Para que la prestación de servicios te deje lo mismo al año, tendrían que ofrecerte unos{' '}
            <strong>{pesos(honorariosEquivalentes(salario))}</strong> al mes.
          </p>
        </>
      )}

      <section>
        <h2>Cómo hablar de plata</h2>
        <ul className="vinetas">
          <li>Busca el cargo en tres portales de empleo de tu ciudad y anota los valores que se repiten.</li>
          <li>Da un rango. Que el valor más bajo sea uno que de verdad aceptarías.</li>
          <li>Pregunta si la cifra es salario básico o incluye comisiones y bonos.</li>
          <li>Compara siempre lo que te llega, no lo que dice el anuncio.</li>
        </ul>
        <p>
          <Link to="/preguntas/p-salario">Practicar “¿Cuál es tu aspiración salarial?”</Link>
        </p>
      </section>

      <section className="citas">
        <p className="nota">
          Es un cálculo aproximado para {anio}. No incluye retención en la fuente, fondos, libranzas ni otros descuentos.
        </p>
        <CitaFuente id="salario2027" />
        <CitaFuente id="aportesEmpleado" />
        <CitaFuente id="aportes2027" />
        <CitaFuente id="independientes2027" />
      </section>
    </PaginaGuia>
  )
}

function Cuenta({ n, v }: { n: string; v: number }) {
  if (v === 0) return null
  return (
    <div>
      <dt>{n}</dt>
      <dd>{v < 0 ? `− ${pesos(-v)}` : pesos(v)}</dd>
    </div>
  )
}
