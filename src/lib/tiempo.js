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

// Días completos desde el último cambio de la tarea (0 si fue hoy)
export function diasSinActualizar(fecha, ahora = Date.now()) {
  return Math.max(0, Math.floor((ahora - new Date(fecha).getTime()) / D))
}

export function etiquetaDias(n) {
  return n === 1 ? '1 día' : `${n} días`
}

// Cortes provisionales (por confirmar): 0–2 verde, 3–5 naranja, 6+ rojo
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

// "hace 35 minutos", "hace 1 hora", "hace 6 horas"; pasadas 24 h, la fecha ("17 dic")
export function haceTexto(fecha, ahora = Date.now()) {
  const ms = ahora - new Date(fecha).getTime()
  if (ms < MIN) return 'hace un momento'
  if (ms < H) {
    const m = Math.floor(ms / MIN)
    return m === 1 ? 'hace 1 minuto' : `hace ${m} minutos`
  }
  if (ms < D) {
    const h = Math.floor(ms / H)
    return h === 1 ? 'hace 1 hora' : `hace ${h} horas`
  }
  return fechaCorta(fecha, ahora)
}

// "17 dic" (con el año si no es el actual: "17 dic 2025")
export function fechaCorta(fecha, ahora = Date.now()) {
  const f = new Date(fecha)
  const otroAnio = f.getFullYear() !== new Date(ahora).getFullYear()
  return f.toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'short',
    ...(otroAnio ? { year: 'numeric' } : {}),
  })
}

// "viernes, 18 de diciembre de 2026, 10:42" (para el tooltip)
export function fechaCompleta(fecha) {
  return new Date(fecha).toLocaleString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
}
