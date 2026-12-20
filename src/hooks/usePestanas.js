import { useCallback, useEffect, useState } from 'react'

const CLAVE = 'gitfolio.pestanas'

// Lee lo guardado y descarta pestañas que ya no existen.
// `validas` son los ids que se pueden abrir (hoy, los proyectos).
function cargar(validas) {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE))
    const abiertas = (guardado?.abiertas ?? []).filter((id) => validas.includes(id))
    const activa = abiertas.includes(guardado?.activa) ? guardado.activa : abiertas.at(-1) ?? null
    return { abiertas, activa }
  } catch {
    return { abiertas: [], activa: null }
  }
}

// Pestañas abiertas del panel derecho y cuál está activa.
// Cada pestaña es el id de un proyecto.
export function usePestanas(validas) {
  const [estado, setEstado] = useState(() => cargar(validas))

  // La app recuerda qué pestañas quedaron abiertas.
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado))
    } catch {
      /* sin almacenamiento: se sigue funcionando sin recordar */
    }
  }, [estado])

  // Abre la pestaña; si ya estaba abierta, solo la activa.
  const abrir = useCallback((id) => {
    setEstado((e) => ({
      abiertas: e.abiertas.includes(id) ? e.abiertas : [...e.abiertas, id],
      activa: id,
    }))
  }, [])

  const activar = useCallback((id) => {
    setEstado((e) => (e.abiertas.includes(id) ? { ...e, activa: id } : e))
  }, [])

  // Al cerrar la activa pasa a la vecina de la derecha (o a la de la izquierda).
  const cerrar = useCallback((id) => {
    setEstado((e) => {
      const i = e.abiertas.indexOf(id)
      if (i === -1) return e
      const abiertas = e.abiertas.filter((x) => x !== id)
      const activa = e.activa === id ? abiertas[i] ?? abiertas[i - 1] ?? null : e.activa
      return { abiertas, activa }
    })
  }, [])

  // Reordena: la pestaña `id` pasa a ocupar el lugar de la pestaña `haciaId`.
  const mover = useCallback((id, haciaId) => {
    setEstado((e) => {
      const desde = e.abiertas.indexOf(id)
      const hasta = e.abiertas.indexOf(haciaId)
      if (desde === -1 || hasta === -1 || desde === hasta) return e
      const abiertas = [...e.abiertas]
      abiertas.splice(desde, 1)
      abiertas.splice(hasta, 0, id)
      return { ...e, abiertas }
    })
  }, [])

  return { abiertas: estado.abiertas, activa: estado.activa, abrir, activar, cerrar, mover }
}
