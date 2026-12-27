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

// Sol de 6:00 a 17:59 y luna de 18:00 a 5:59: los rayos del sol giran despacio y las estrellitas de
// la luna titilan. Al cambiar de turno uno se desvanece y entra el otro.
function SolLuna({ dia }) {
  return (
    <span className={`sol-luna ${dia ? 'dia' : 'noche'}`} aria-hidden="true">
      <svg className="sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="4.2" fill="currentColor" />
        <g className="rayos">
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
        </g>
      </svg>
      <svg className="luna" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 15A8 8 0 0 1 9 5a8 8 0 1 0 10 10z" />
        <circle className="estrella" cx="17.5" cy="5.5" r="1.2" />
        <circle className="estrella e2" cx="21" cy="10" r="0.9" />
      </svg>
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
      <SolLuna dia={h24 >= 6 && h24 < 18} />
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
