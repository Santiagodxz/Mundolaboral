import { useState } from 'react'
import { PaginaGuia } from '../componentes/PaginaGuia'
import { actualizar, usarEstado } from '../lib/almacen'

const LISTAS = [
  {
    nombre: 'El día anterior',
    puntos: [
      ['a1', 'Leer otra vez el anuncio y las funciones del cargo'],
      ['a2', 'Anotar tres datos de la empresa y tres preguntas para hacerles'],
      ['a3', 'Confirmar hora, dirección o enlace, y nombre de quien entrevista'],
      ['a4', 'Decir en voz alta tu “Háblame de ti” dos veces'],
      ['a5', 'Dejar lista la ropa: limpia, cómoda y acorde con la empresa'],
    ],
  },
  {
    nombre: 'Si es presencial',
    puntos: [
      ['p1', 'Revisar la ruta y salir con 30 minutos de margen'],
      ['p2', 'Llevar cédula para la portería y dos copias de la hoja de vida'],
      ['p3', 'Guardar el teléfono de contacto por si hay un trancón'],
      ['p4', 'Silenciar el celular antes de entrar'],
      ['p5', 'Saludar con amabilidad desde la recepción'],
    ],
  },
  {
    nombre: 'Si es virtual',
    puntos: [
      ['v1', 'Probar cámara, micrófono y enlace una hora antes'],
      ['v2', 'Tener datos en el celular por si se cae el internet'],
      ['v3', 'Buscar un lugar con luz de frente y sin ruido'],
      ['v4', 'Avisar en la casa a qué hora empiezas'],
      ['v5', 'Vestirte completo, también de la cintura para abajo'],
    ],
  },
  {
    nombre: 'Después',
    puntos: [
      ['d1', 'Escribir qué te preguntaron y qué te costó responder'],
      ['d2', 'Enviar el mensaje de agradecimiento en las siguientes 24 horas'],
      ['d3', 'Si no responden en la fecha que dijeron, preguntar una vez con amabilidad'],
    ],
  },
] as const

const MENSAJE = `Buenos días, [nombre]:

Gracias por el tiempo de ayer. Me gustó conocer [algo específico que te contaron] y confirmo mi interés en el cargo de [cargo].

Quedo atento a los siguientes pasos.

[Tu nombre]
[Tu celular]`

export function GuiaDia() {
  const { lista } = usarEstado()
  const [copiado, setCopiado] = useState<'no' | 'si' | 'error'>('no')
  const alternar = (id: string) =>
    actualizar((e) => ({ ...e, lista: e.lista.includes(id) ? e.lista.filter((x) => x !== id) : [...e.lista, id] }))

  return (
    <PaginaGuia titulo="El día de la entrevista" intro="Marca lo que ya tienes listo. Queda guardado para que vuelvas a revisarlo.">
      <div className="listas">
        {LISTAS.map((l) => (
          <fieldset key={l.nombre} className="hoja">
            <legend>{l.nombre}</legend>
            {l.puntos.map(([id, texto]) => (
              <label key={id} className="punto-lista">
                <input type="checkbox" checked={lista.includes(id)} onChange={() => alternar(id)} />
                <span>{texto}</span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      {lista.length > 0 && (
        <button className="boton-2" onClick={() => actualizar((e) => ({ ...e, lista: [] }))}>
          Desmarcar todo para otra entrevista
        </button>
      )}

      <section>
        <h2>Mensaje de agradecimiento</h2>
        <pre className="mensaje">{MENSAJE}</pre>
        <button
          className="boton"
          onClick={() =>
            navigator.clipboard.writeText(MENSAJE).then(
              () => setCopiado('si'),
              () => setCopiado('error'),
            )
          }
        >
          {copiado === 'si' ? 'Mensaje copiado' : 'Copiar mensaje'}
        </button>
        <p role="status" className="nota">
          {copiado === 'error' && 'No se pudo copiar. Selecciona el texto y cópialo a mano.'}
          {copiado === 'si' && 'Cambia lo que está entre corchetes antes de enviarlo.'}
        </p>
      </section>
    </PaginaGuia>
  )
}
