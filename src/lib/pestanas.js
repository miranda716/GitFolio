// Las pestañas del panel derecho son proyectos ("gitfolio") o archivos de un
// proyecto ("md:gitfolio/contexto_gitfolio.md"). Este id es lo que se guarda.
const PREFIJO = 'md:'

export function idArchivo(proyectoId, nombre) {
  return `${PREFIJO}${proyectoId}/${nombre}`
}

// { tipo: 'proyecto', proyectoId } o { tipo: 'archivo', proyectoId, nombre }
export function analizarId(id) {
  if (id.startsWith(PREFIJO)) {
    const resto = id.slice(PREFIJO.length)
    const corte = resto.indexOf('/')
    return { tipo: 'archivo', proyectoId: resto.slice(0, corte), nombre: resto.slice(corte + 1) }
  }
  return { tipo: 'proyecto', proyectoId: id }
}
