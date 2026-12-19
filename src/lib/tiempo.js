const MIN = 60e3
const H = 3600e3
const D = 86400e3

// "35 min", "2 h", "1 d"
export function tiempoRelativo(fecha, ahora = Date.now()) {
  const ms = ahora - new Date(fecha).getTime()
  if (ms < H) return `${Math.max(1, Math.floor(ms / MIN))} min`
  if (ms < D) return `${Math.floor(ms / H)} h`
  return `${Math.floor(ms / D)} d`
}

// Días desde el último cambio de la tarea (mínimo 1)
export function diasSinActualizar(fecha, ahora = Date.now()) {
  return Math.max(1, Math.floor((ahora - new Date(fecha).getTime()) / D))
}

export function etiquetaDias(n) {
  return n === 1 ? '1 día' : `${n} días`
}

// Cortes provisionales (por confirmar): 1–2 verde, 3–5 naranja, 6+ rojo
export function colorContador(n) {
  if (n <= 2) return 'var(--test)'
  if (n <= 5) return 'var(--warn)'
  return 'var(--error)'
}

// "2026-12-18" en hora local
export function claveDia(fecha) {
  const y = fecha.getFullYear()
  const m = String(fecha.getMonth() + 1).padStart(2, '0')
  const d = String(fecha.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
