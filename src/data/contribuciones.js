import { claveDia } from '../lib/tiempo.js'

// Datos de ejemplo generados con una semilla: siempre salen iguales.
// Forma: { cuenta, plataforma, dia, cantidad } (requerimientos.md §12).
const DIA = 86400000

function aleatorio(semilla) {
  let a = semilla >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function generar(cuenta, plataforma, semilla, intensidad) {
  const rnd = aleatorio(semilla)
  const hoy = new Date()
  hoy.setHours(12, 0, 0, 0)
  const filas = []
  let racha = 0
  for (let i = 364; i >= 0; i--) {
    const d = new Date(hoy.getTime() - i * DIA)
    const finde = d.getDay() === 0 || d.getDay() === 6
    // rachas: varios días seguidos con trabajo
    if (racha <= 0 && rnd() < 0.12) racha = 2 + Math.floor(rnd() * 6)
    let cantidad = 0
    if (racha > 0) {
      racha--
      cantidad = Math.round(rnd() * 8 * intensidad * (finde ? 0.5 : 1))
    } else if (rnd() < 0.08) {
      cantidad = 1
    }
    if (cantidad > 0) filas.push({ cuenta, plataforma, dia: claveDia(d), cantidad })
  }
  return filas
}

export const CONTRIBUCIONES = [
  ...generar('cmirandagarces33', 'github', 33, 1.2),
  ...generar('miranda716', 'github', 716, 0.9),
  ...generar('miranda716', 'gitlab', 7160, 1.5),
]
