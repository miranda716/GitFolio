import { useEffect, useState } from 'react'
import { AVATARES, CUENTAS } from '../../data/cuentas.js'
import { fechaCompleta } from '../../lib/tiempo.js'
import './StatusBar.css'

// Una paleta del reloj: al cambiar el valor, la mitad de arriba vieja cae
// y deja ver la nueva (como un reloj de paletas).
function Paleta({ valor, ancho }) {
  const [actual, setActual] = useState(valor)
  const [anterior, setAnterior] = useState(null)

  useEffect(() => {
    if (valor === actual) return undefined
    setAnterior(actual)
    setActual(valor)
    const id = setTimeout(() => setAnterior(null), 600)
    return () => clearTimeout(id)
  }, [valor])

  return (
    <span className={`paleta ${ancho}`} aria-hidden="true">
      <span className="media arriba">
        <span>{actual}</span>
      </span>
      <span className="media abajo">
        <span>{anterior ?? actual}</span>
      </span>
      {anterior !== null && (
        <>
          <span className="media arriba cae">
            <span>{anterior}</span>
          </span>
          <span className="media abajo sube">
            <span>{actual}</span>
          </span>
        </>
      )}
    </span>
  )
}

// Hora en 12 horas, como el reloj de paletas: "5", "11" y "AM"
function Reloj({ ahora }) {
  const h24 = ahora.getHours()
  const hora = String(h24 % 12 || 12)
  const minutos = String(ahora.getMinutes()).padStart(2, '0')
  const periodo = h24 < 12 ? 'AM' : 'PM'
  return (
    <time
      className="reloj-paletas"
      dateTime={ahora.toISOString()}
      title={fechaCompleta(ahora)}
      aria-label={`${hora}:${minutos} ${periodo}`}
    >
      <span className="reloj-periodo" aria-hidden="true">
        {periodo}
      </span>
      <Paleta valor={hora} ancho="una" />
      <Paleta valor={minutos} ancho="dos" />
    </time>
  )
}

export default function StatusBar({ ruta }) {
  const [ahora, setAhora] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), 1000)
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
        <Reloj ahora={ahora} />
      </div>
    </footer>
  )
}
