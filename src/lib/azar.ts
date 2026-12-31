export type Azar = () => number

/** Generador con semilla (mulberry32): la misma semilla produce los mismos ejercicios. */
export function crearAzar(semilla: number): Azar {
  let a = semilla >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const semillaNueva = () => Math.floor(Math.random() * 2 ** 31)

export const entero = (r: Azar, min: number, max: number) => min + Math.floor(r() * (max - min + 1))

export const elegir = <T>(r: Azar, lista: readonly T[]): T => lista[Math.floor(r() * lista.length)]

export function barajar<T>(r: Azar, lista: readonly T[]): T[] {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}
