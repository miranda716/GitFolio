import { useState } from 'react'
import Pildora from './Pildora.jsx'
import { AVATARES } from '../../data/cuentas.js'
import { fechaCompleta, haceTexto } from '../../lib/tiempo.js'

const ACCIONES = { push: 'Push', merge: 'Merge' }

const TRAZO = {
  width: 16,
  height: 16,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

// pull request: dos nodos a la izquierda unidos, y un tercero con flecha
function IconoPush() {
  return (
    <svg {...TRAZO}>
      <circle cx="4" cy="3.5" r="1.6" />
      <circle cx="4" cy="12.5" r="1.6" />
      <line x1="4" y1="5.1" x2="4" y2="10.9" />
      <circle cx="12" cy="12.5" r="1.6" />
      <path d="M12 10.9V6.5a2 2 0 0 0-2-2H8.5" />
      <path d="M10 2.5l-1.8 2 1.8 2" />
    </svg>
  )
}

// merge: dos ramas que se unen en un nodo
function IconoMerge() {
  return (
    <svg {...TRAZO}>
      <circle cx="4" cy="3.5" r="1.6" />
      <circle cx="4" cy="12.5" r="1.6" />
      <line x1="4" y1="5.1" x2="4" y2="10.9" />
      <circle cx="12" cy="9" r="1.6" />
      <path d="M4 5.1c0 2.6 2.2 3.9 6.4 3.9" />
    </svg>
  )
}

// Foto del autor; si no hay foto (o no carga) se muestra su inicial
function AvatarAutor({ cuenta }) {
  const [fallo, setFallo] = useState(false)
  const src = AVATARES[cuenta]

  if (!src || fallo) {
    return (
      <span className="avatar-autor inicial" title={cuenta} aria-hidden="true">
        {cuenta[0].toUpperCase()}
      </span>
    )
  }
  return (
    <img
      className="avatar-autor"
      src={src}
      alt=""
      title={cuenta}
      width="32"
      height="32"
      onError={() => setFallo(true)}
    />
  )
}

// `sinProyecto`: dentro de la pestaña de un proyecto no se repite su nombre.
export default function HistorialPush({ pushes, proyectos, sinProyecto = false }) {
  const proyecto = (id) => proyectos.find((p) => p.id === id)
  const ordenados = [...pushes].sort((a, b) => new Date(b.fecha) - new Date(a.fecha))

  return (
    <section className="seccion seccion-borde">
      <div className="lista-push">
        <h2 className="titulo-borde">historial de push</h2>
        {ordenados.map((p) => {
          const ok = p.check === 'ok'
          return (
            <div className="fila-push" key={p.id}>
              <AvatarAutor cuenta={p.cuenta} />
              <div className="push-centro">
                <div className="push-titulo">
                  {p.titulo}
                  {p.masCommits > 0 && <span className="push-mas"> +{p.masCommits}</span>}
                </div>
                <div className="push-meta">
                  <span className={'push-icono ' + p.accion}>
                    {p.accion === 'merge' ? <IconoMerge /> : <IconoPush />}
                  </span>
                  <span>{ACCIONES[p.accion]}</span>
                  <Pildora color={p.rama === 'main' ? 'var(--main)' : 'var(--test)'}>{p.rama}</Pildora>
                  {sinProyecto ? (
                    <span>· {p.cuenta}</span>
                  ) : (
                    <span>
                      · <span className={'nombre-proyecto ' + proyecto(p.proyectoId)?.color}>{proyecto(p.proyectoId)?.nombre}</span> · {p.cuenta}
                    </span>
                  )}
                </div>
              </div>
              <div className="push-der">
                <time className="push-tiempo" dateTime={p.fecha} title={fechaCompleta(p.fecha)}>
                  {haceTexto(p.fecha)}
                </time>
                <span
                  className={ok ? 'check ok' : 'check fallo'}
                  role="img"
                  aria-label={ok ? 'check correcto' : 'check con error'}
                >
                  {ok ? '✓' : '✗'}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
