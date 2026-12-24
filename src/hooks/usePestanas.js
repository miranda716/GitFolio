import { useCallback, useEffect, useState } from 'react'

const CLAVE = 'gitfolio.pestanas'

// Lee lo guardado y descarta pestañas que ya no existen.
// `validas` son los ids que se pueden abrir (hoy, los proyectos).
function cargar(validas) {
  const vacio = { abiertas: [], activa: null, vista: '1x1', segunda: null }
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE))
    const abiertas = (guardado?.abiertas ?? []).filter((id) => validas.includes(id))
    const activa = abiertas.includes(guardado?.activa) ? guardado.activa : abiertas.at(-1) ?? null
    const vista = guardado?.vista === '1x2' ? '1x2' : '1x1'
    // la segunda columna solo vale si sigue abierta y no es la primera
    const segunda =
      vista === '1x2' && abiertas.includes(guardado?.segunda) && guardado.segunda !== abiertas[0]
        ? guardado.segunda
        : null
    return { abiertas, activa, vista, segunda }
  } catch {
    return vacio
  }
}

// Pone `id` a la vista: en 1x2 la primera pestaña es la columna 1 (fija) y
// cualquier otra pasa a ser la columna 2.
function enfocar(e, id) {
  if (e.vista === '1x2' && id !== e.abiertas[0]) return { ...e, activa: id, segunda: id }
  return { ...e, activa: id }
}

// Pestañas abiertas del panel derecho, cuál está activa y cómo se divide.
// Cada pestaña es el id de un proyecto.
//   vista 1x1: una pestaña visible (la activa).
//   vista 1x2: dos columnas. La pestaña 1 (primera de la barra) queda fija a
//   la izquierda y solo la columna 2 cambia de proyecto.
export function usePestanas(validas) {
  const [estado, setEstado] = useState(() => cargar(validas))

  // La app recuerda qué pestañas quedaron abiertas y la vista.
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado))
    } catch {
      /* sin almacenamiento: se sigue funcionando sin recordar */
    }
  }, [estado])

  // Abre la pestaña; si ya estaba abierta, solo la pone a la vista.
  const abrir = useCallback((id) => {
    setEstado((e) =>
      enfocar({ ...e, abiertas: e.abiertas.includes(id) ? e.abiertas : [...e.abiertas, id] }, id),
    )
  }, [])

  const activar = useCallback((id) => {
    setEstado((e) => (e.abiertas.includes(id) ? enfocar(e, id) : e))
  }, [])

  const cerrar = useCallback((id) => {
    setEstado((e) => {
      const i = e.abiertas.indexOf(id)
      if (i === -1) return e
      let abiertas = e.abiertas.filter((x) => x !== id)
      let segunda = e.segunda === id ? null : e.segunda

      // En 1x2, al cerrar la pestaña 1 la pestaña 2 pasa a ser la 1
      if (e.vista === '1x2' && i === 0 && segunda) {
        abiertas = [segunda, ...abiertas.filter((x) => x !== segunda)]
        segunda = null
      }

      // En 1x1 pasa a la vecina de la derecha (o a la de la izquierda)
      const activa =
        e.activa !== id ? e.activa : e.vista === '1x2' ? abiertas[0] ?? null : abiertas[i] ?? abiertas[i - 1] ?? null
      return { ...e, abiertas, activa, segunda }
    })
  }, [])

  // Reordena: la pestaña `id` pasa a ocupar el lugar de la pestaña `haciaId`.
  // En 1x2 la pestaña 1 no se mueve ni se cambia por otra.
  const mover = useCallback((id, haciaId) => {
    setEstado((e) => {
      const desde = e.abiertas.indexOf(id)
      const hasta = e.abiertas.indexOf(haciaId)
      if (desde === -1 || hasta === -1 || desde === hasta) return e
      if (e.vista === '1x2' && (desde === 0 || hasta === 0)) return e
      const abiertas = [...e.abiertas]
      abiertas.splice(desde, 1)
      abiertas.splice(hasta, 0, id)
      return { ...e, abiertas }
    })
  }, [])

  const cambiarVista = useCallback((vista) => {
    setEstado((e) => {
      if (e.vista === vista) return e
      if (vista === '1x2') {
        // la pestaña activa (si no es la 1) arranca como columna 2
        const segunda = e.activa && e.activa !== e.abiertas[0] ? e.activa : null
        return { ...e, vista, segunda }
      }
      // al volver a 1x1 se queda a la vista la pestaña de la columna 2, si había
      return { ...e, vista, activa: e.segunda ?? e.activa ?? e.abiertas[0] ?? null, segunda: null }
    })
  }, [])

  return {
    abiertas: estado.abiertas,
    activa: estado.activa,
    vista: estado.vista,
    segunda: estado.segunda,
    abrir,
    activar,
    cerrar,
    mover,
    cambiarVista,
  }
}
