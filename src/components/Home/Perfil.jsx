import { useEffect, useState } from 'react'
import Carita from '../Carita/Carita.jsx'

const PERFIL = {
  nombre: 'Cristian David Miranda Garces',
  rol: 'Ingeniero de sistemas',
  ciudad: 'Cereté, Córdoba',
  zona: 'America/Bogota',
}

function horaEnCiudad() {
  return new Date().toLocaleTimeString('es-CO', {
    hourCycle: 'h23',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: PERFIL.zona,
  })
}

// SVG porque el emoji de bandera no se ve en Windows (muestra "CO").
function BanderaColombia() {
  return (
    <svg className="bandera" width="18" height="12" viewBox="0 0 18 12" role="img" aria-label="Colombia">
      <rect width="18" height="6" fill="#FCD116" />
      <rect y="6" width="18" height="3" fill="#003893" />
      <rect y="9" width="18" height="3" fill="#CE1126" />
    </svg>
  )
}

export default function Perfil() {
  const [hora, setHora] = useState(horaEnCiudad)

  useEffect(() => {
    const id = setInterval(() => setHora(horaEnCiudad()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="perfil">
      <Carita />
      <div className="perfil-datos">
        <h1 className="perfil-nombre">{PERFIL.nombre}</h1>
        <p className="perfil-linea">
          {PERFIL.rol} · {PERFIL.ciudad} <BanderaColombia />
        </p>
        <p className="perfil-hora">{hora}</p>
      </div>
    </header>
  )
}
