import { useEffect, useState } from 'react'
import { AVATARES, CUENTAS } from '../../data/cuentas.js'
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

  const usuarios = Object.values(CUENTAS)

  return (
    <footer className="estado">
      <div className="estado-izq">
        <span className="sync">
          <i className="punto" aria-hidden="true" />
          sincronizado · hace 2 min
        </span>
        <button type="button" className="actualizar" title="Actualizar" aria-label="Actualizar">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3" />
          </svg>
        </button>
      </div>
      <div className="estado-centro" title="Ubicación actual">
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z" />
        </svg>
        {ruta}
      </div>
      <div className="estado-der">
        <span className="cuentas-estado">
          <span className="avatares">
            {usuarios.map((u) => (
              <span className="avatar-estado" key={u} tabIndex={0} data-nombre={u} aria-label={u}>
                {AVATARES[u] ? <img src={AVATARES[u]} alt="" /> : u[0].toUpperCase()}
              </span>
            ))}
          </span>
          {usuarios.length} cuentas
        </span>
        <span>{hora}</span>
      </div>
    </footer>
  )
}
