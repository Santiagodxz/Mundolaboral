import { Check, CircleAlert } from 'lucide-react'
import type { Analisis } from '../lib/analisis'

/** Señales encontradas en una respuesta abierta. No es una calificación. */
export function Revision({ analisis }: { analisis: Analisis }) {
  if (!analisis.senales.length) return null
  return (
    <section className="revision" aria-label="Revisión automática">
      <ul>
        {analisis.senales.map((s) => (
          <li key={s.id} className={s.ok ? 'senal-ok' : 'senal-falta'}>
            {s.ok ? <Check size={20} aria-hidden /> : <CircleAlert size={20} aria-hidden />}
            <span>
              <span className="oculto">{s.ok ? 'Bien: ' : 'Por mejorar: '}</span>
              {s.texto}
            </span>
          </li>
        ))}
      </ul>
      <p className="nota">Esta revisión busca pistas en tus palabras. No entiende el contenido: compáralo tú con el ejemplo.</p>
    </section>
  )
}
