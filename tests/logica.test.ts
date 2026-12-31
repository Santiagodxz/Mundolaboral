import { describe, expect, it } from 'vitest'
import { PREGUNTAS } from '../src/data/preguntas'
import { ESTADO_INICIAL, interpretar, repasar } from '../src/lib/almacen'
import { analizar } from '../src/lib/analisis'
import { armarEntrevista, pideHistoria } from '../src/lib/entrevista'
import { diasEntre, racha, sumarDias } from '../src/lib/fechas'
import { armarPlan } from '../src/lib/plan'
import { calcularEmpleado, calcularIndependiente, honorariosEquivalentes, PARAMETROS } from '../src/lib/salario'
import { POR_AREA, sesionDeArea, sesionDelDia } from '../src/lib/sesion'
import { AREAS } from '../src/data/catalogos'

const fallan = (texto: string, op = {}) => analizar(texto, op).senales.filter((s) => !s.ok).map((s) => s.id)

describe('análisis de respuestas', () => {
  it('reconoce una buena historia', () => {
    const t =
      'En mi práctica las facturas estaban en cajas sin orden y me pidieron las del último trimestre. Clasifiqué por mes y proveedor, armé un índice en Excel y le expliqué el sistema a mis compañeras. Al final, encontrar una factura pasó de dos días a cuatro horas.'
    expect(fallan(t, { experiencia: true })).toEqual([])
  })
  it('señala lo que falta y repregunta', () => {
    expect(fallan('Bien, trabajo muy bien.')).toContain('largo')
    const grupal =
      'En el proyecto teníamos un problema con el inventario porque las cuentas no daban. Nos reunimos, revisamos todo, cambiamos el formato, hablamos con la bodega y terminamos el informe. Fue un trabajo muy bonito y todos quedaron contentos con lo que hicimos en el salón.'
    expect(fallan(grupal, { experiencia: true })).toContain('accion')
    expect(analizar(grupal, { experiencia: true }).repregunta).toMatch(/tú qué hiciste/)
  })
  it('detecta muletillas, frases gastadas y quejas', () => {
    const f = fallan('Pues o sea yo soy muy perfeccionista, pues la verdad mi jefe era pésimo, o sea no sabía nada.')
    expect(f).toEqual(expect.arrayContaining(['muletillas', 'cliche', 'queja']))
  })
  it('no confunde palabras comunes con acciones propias', () => {
    expect(fallan('Después del café también hubo comité, y no sé qué más decir sobre el tema porque todo fue normal en la oficina y la gente estaba tranquila con el plan que había para el año, así que nada especial.', { experiencia: true })).toContain('accion')
  })
  it('reconoce como buenos los ejemplos del propio banco', () => {
    const flojos = PREGUNTAS.filter((p) => {
      const f = fallan(p.ejemplo, { ingles: p.categoria === 'ingles', experiencia: pideHistoria(p), preguntar: p.id === 'p-preguntas-tuyas' })
      return f.length > (pideHistoria(p) ? 1 : 0)
    })
    expect(flojos.map((p) => p.id)).toEqual([])
  })
})

describe('repaso y rachas', () => {
  it('espacia los aciertos y reinicia con un error', () => {
    const a = repasar(undefined, true, '2027-01-10')
    expect(a).toMatchObject({ caja: 1, vence: '2027-01-11' })
    const b = repasar(a, true, '2027-01-11')
    expect(b).toMatchObject({ caja: 2, vence: '2027-01-14' })
    expect(repasar(b, false, '2027-01-14')).toMatchObject({ caja: 0, vence: '2027-01-14', intentos: 3, aciertos: 2 })
  })
  it('cuenta días seguidos, incluso al cambiar de año', () => {
    const dias = { '2026-12-30': 2, '2026-12-31': 1, '2027-01-01': 4 }
    expect(racha(dias, '2027-01-01')).toBe(3)
    expect(racha(dias, '2027-01-02')).toBe(3)
    expect(racha(dias, '2027-01-03')).toBe(0)
    expect(sumarDias('2026-12-31', 1)).toBe('2027-01-01')
    expect(diasEntre('2026-12-31', '2027-01-07')).toBe(7)
  })
})

describe('salario 2027', () => {
  it('el mínimo con auxilio suma 2.222.000 antes de descuentos', () => {
    expect(PARAMETROS.smmlv + PARAMETROS.auxilio).toBe(2_222_000)
    expect(calcularEmpleado(PARAMETROS.smmlv).neto).toBe(2_222_000 - 2 * Math.round(PARAMETROS.smmlv * 0.04))
  })
  it('quita el auxilio por encima de dos salarios mínimos', () => {
    expect(calcularEmpleado(PARAMETROS.smmlv * 2).transporte).toBe(PARAMETROS.auxilio)
    expect(calcularEmpleado(PARAMETROS.smmlv * 2 + 1).transporte).toBe(0)
  })
  it('el independiente cotiza mínimo sobre un salario mínimo', () => {
    const r = calcularIndependiente(2_500_000)
    expect(r.base).toBe(PARAMETROS.smmlv)
    expect(r.salud + r.pension + r.arl).toBeGreaterThan(559_000)
    expect(r.salud + r.pension + r.arl).toBeLessThan(560_000)
  })
  it('los honorarios equivalentes compensan aportes y prestaciones', () => {
    expect(honorariosEquivalentes(2_500_000)).toBeGreaterThan(3_000_000)
  })
})

describe('sesiones y simulador', () => {
  it('el turno del día trae las seis áreas y termina escribiendo', () => {
    for (let s = 0; s < 200; s++) {
      const x = sesionDelDia(ESTADO_INICIAL, s)
      expect(new Set(x.map((e) => e.area)).size).toBe(6)
      expect(x.filter((e) => e.tipo === 'escribir')).toHaveLength(1)
      expect(x[5].tipo).toBe('escribir')
    }
  })
  it('cada área llena su sesión sin repetir', () => {
    for (const a of AREAS)
      for (let s = 0; s < 50; s++) {
        const x = sesionDeArea(a.id, ESTADO_INICIAL, s)
        expect(new Set(x.map((e) => e.id)).size, a.id).toBe(POR_AREA)
      }
  })
  it('prioriza lo que toca repasar', () => {
    const estado = { ...ESTADO_INICIAL, ejercicios: { 'c-plazo': { caja: 0, vence: '2020-01-01', intentos: 1, aciertos: 0 } } }
    expect(sesionDeArea('casos', estado, 7)[0].id).toBe('c-plazo')
  })
  it('las entrevistas no repiten preguntas y abren y cierran bien', () => {
    for (let s = 0; s < 100; s++)
      for (const cargo of ['general', 'tecnologia', 'salud'] as const)
        for (const n of [4, 8] as const) {
          const x = armarEntrevista('jefe', cargo, n, s)
          expect(new Set(x.map((p) => p.id)).size).toBe(n)
          expect(x[0].id).toBe('p-hablame')
          expect(x[n - 1].id).toBe('p-preguntas-tuyas')
        }
  })
  it('el plan cabe en los días que quedan y conserva lo esencial', () => {
    for (const d of [0, 1, 2, 5, 9, 30]) {
      const plan = armarPlan(d)
      expect(plan.length).toBeLessThanOrEqual(Math.max(1, d))
      expect(plan.every((g) => g.pasos.length > 0)).toBe(true)
      expect(plan.flatMap((g) => g.pasos.map((p) => p.id))).toContain('lista')
    }
  })
  it('rechaza copias dañadas y completa las antiguas', () => {
    expect(interpretar('hola')).toBeNull()
    expect(interpretar('{"version":9}')).toBeNull()
    expect(interpretar('{"version":1,"turnos":3,"historias":"x"}')).toMatchObject({ turnos: 3, historias: [] })
  })
})
