import { describe, expect, it } from 'vitest'
import { generar, TIPOS_GENERADOS } from '../src/lib/generadores'

describe.each(TIPOS_GENERADOS)('generador de %s', (tipo) => {
  it('siempre da cuatro opciones distintas y una correcta', () => {
    for (let s = 0; s < 1500; s++) {
      const e = generar(tipo, s)
      const claves = e.figura ? e.figura.opciones.map((c) => JSON.stringify(c)) : e.opciones
      expect(new Set(claves).size, `${tipo} ${s}`).toBe(4)
      expect(e.correcta).toBeGreaterThanOrEqual(0)
      expect(e.correcta).toBeLessThan(4)
      expect(`${e.enunciado}${e.contexto}${e.explicacion}${e.opciones}`).not.toMatch(/NaN|undefined,|Infinity/)
    }
  })

  it('es reproducible con la misma semilla', () => {
    expect(generar(tipo, 42)).toEqual(generar(tipo, 42))
  })
})

const aNumero = (t: string) => Number(t.replace(/[^\d]/g, ''))

describe('exactitud', () => {
  it('las series cumplen la regla que explican', () => {
    let revisadas = 0
    for (let s = 0; s < 600; s++) {
      const e = generar('series', s)
      const v = e.contexto!.replace('?', '').trim().split(/\s+/).map(aNumero)
      const r = aNumero(e.opciones[e.correcta])
      const suma = e.explicacion.match(/^Cada número suma (\d+)\.$/)
      if (suma) {
        revisadas++
        expect(r).toBe(v[4] + Number(suma[1]))
      }
      if (e.explicacion.startsWith('Cada número es la suma')) {
        revisadas++
        expect(r).toBe(v[4] + v[5])
      }
      if (e.explicacion.startsWith('Se alternan')) {
        revisadas++
        const [a, b] = e.explicacion.match(/\d+/g)!.map(Number)
        ;[...v, r].forEach((x, i, l) => i && expect(x - l[i - 1]).toBe(i % 2 ? a : -b))
      }
      if (e.explicacion.startsWith('La diferencia crece')) {
        revisadas++
        const d = e.explicacion.match(/\d+/g)!.map(Number)
        ;[...v, r].forEach((x, i, l) => i && expect(x - l[i - 1]).toBe(d[i - 1]))
      }
    }
    expect(revisadas).toBeGreaterThan(200)
  })

  it('los descuentos y porcentajes son correctos', () => {
    for (let s = 0; s < 600; s++) {
      const e = generar('porcentajes', s)
      const r = aNumero(e.opciones[e.correcta])
      const d = e.enunciado.match(/cuesta \$([\d.]+) y tiene (\d+) %/)
      if (d) expect(r).toBeCloseTo(aNumero(d[1]) * (1 - Number(d[2]) / 100), 4)
      const p = e.enunciado.match(/De ([\d.]+) pedidos, ([\d.]+)/)
      if (p) expect(r).toBeCloseTo((aNumero(p[2]) / aNumero(p[1])) * 100, 4)
      const iva = e.enunciado.match(/cuesta \$([\d.]+) más IVA/)
      if (iva) expect(r).toBe(Math.round(aNumero(iva[1]) * 1.19))
    }
  })

  it('en atención solo un código coincide', () => {
    for (let s = 0; s < 300; s++) {
      const e = generar('atencion', s)
      expect(e.opciones.filter((o) => o === e.contexto)).toHaveLength(1)
      expect(e.opciones[e.correcta]).toBe(e.contexto)
    }
  })
})
