import { useLayoutEffect, useState } from 'react'

const CLAVE = 'gitfolio-tema'

function leerTema() {
  try {
    const guardado = localStorage.getItem(CLAVE)
    if (guardado === 'claro' || guardado === 'oscuro') return guardado
  } catch {
    // sin acceso al almacenamiento: se usa el oscuro
  }
  return 'oscuro'
}

export function useTheme() {
  const [tema, setTema] = useState(leerTema)

  useLayoutEffect(() => {
    document.documentElement.dataset.tema = tema
    try {
      localStorage.setItem(CLAVE, tema)
    } catch {
      // se ignora
    }
  }, [tema])

  const alternarTema = () =>
    setTema((t) => (t === 'oscuro' ? 'claro' : 'oscuro'))

  return { tema, alternarTema }
}
