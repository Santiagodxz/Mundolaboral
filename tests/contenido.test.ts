import { describe, expect, it } from 'vitest'
import { AREAS, CARGOS } from '../src/data/catalogos'
import { FUENTES } from '../src/data/fuentes'
import { PREGUNTAS, preguntaPorId } from '../src/data/preguntas'
import { FIJOS, fijosDe } from '../src/lib/sesion'

const repetidos = (ids: string[]) => ids.filter((id, i) => ids.indexOf(id) !== i)

describe('contenido', () => {
  it('no repite identificadores', () => {
    expect(repetidos(FIJOS.map((e) => e.id))).toEqual([])
    expect(repetidos(PREGUNTAS.map((p) => p.id))).toEqual([])
  })

  it('cada ejercicio de opción tiene opciones distintas y una correcta válida', () => {
    for (const e of FIJOS) {
      if (e.tipo !== 'opcion') continue
      expect(new Set(e.opciones).size, e.id).toBe(e.opciones.length)
      expect(e.opciones[e.correcta], e.id).toBeTruthy()
    }
  })

  it('cita solo fuentes que existen y con enlace', () => {
    for (const e of FIJOS) if (e.fuente) expect(FUENTES[e.fuente], e.id).toBeDefined()
    for (const f of Object.values(FUENTES)) expect(f.url).toMatch(/^https?:\/\//)
  })

  it('todo lo que afirma sobre derechos lleva fuente', () => {
    for (const e of fijosDe('derechos')) expect(e.fuente, e.id).toBeDefined()
  })

  it('los ejercicios de escritura apuntan a una pregunta real', () => {
    for (const e of FIJOS) if (e.tipo === 'escribir') expect(preguntaPorId(e.preguntaId), e.id).toBeDefined()
  })

  it('hay suficiente práctica por área y por cargo', () => {
    for (const a of AREAS) expect(fijosDe(a.id).length, a.id).toBeGreaterThanOrEqual(15)
    for (const c of CARGOS) {
      if (c.id === 'general') continue
      expect(PREGUNTAS.filter((p) => p.cargo === c.id).length, c.id).toBeGreaterThanOrEqual(3)
    }
  })

  it('la respuesta correcta no se delata por ser la más larga', () => {
    for (const area of AREAS) {
      const ops = fijosDe(area.id).filter((e) => e.tipo === 'opcion')
      if (ops.length < 10) continue
      const delatadas = ops.filter((e) => e.opciones.every((o, i) => i === e.correcta || o.length < e.opciones[e.correcta].length))
      expect(delatadas.length / ops.length, area.id).toBeLessThan(0.45)
    }
  })
})
