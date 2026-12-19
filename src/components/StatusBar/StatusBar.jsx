import { useEffect, useState } from 'react'
import { CUENTAS } from '../../data/cuentas.js'
import './StatusBar.css'

function horaActual() {
  return new Date().toLocaleTimeString('es-CO', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

export default function StatusBar({ ruta }) {
  const [hora, setHora] = useState(horaActual)

  useEffect(() => {
    const id = setInterval(() => setHora(horaActual()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer className="estado">
      <div className="estado-izq">
        <span className="sync">
          <i className="punto" aria-hidden="true" />
          sincronizado hace 2 min
        </span>
        <button type="button" className="actualizar">
          ↻ actualizar
        </button>
      </div>
      <div className="estado-centro" title="Ubicación actual">
        {ruta}
      </div>
      <div className="estado-der">
        <span>{CUENTAS[1]} · {CUENTAS[2]}</span>
        <span>{hora}</span>
      </div>
    </footer>
  )
}
