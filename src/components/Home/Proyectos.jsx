import { CODIGOS, tituloHerramienta as titulo } from '../../lib/herramientas.js'
import { haceTexto } from '../../lib/tiempo.js'

// Último push de un proyecto (el más reciente), o null si no tiene
function ultimoPush(pushes, id) {
  return (
    pushes
      .filter((x) => x.proyectoId === id)
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))[0] ?? null
  )
}

// Clic en una tarjeta: abre la pestaña del proyecto o la enfoca si ya está abierta.
export default function Proyectos({ proyectos, pushes, tareas, abiertos, onAbrir }) {
  return (
    <section className="seccion">
      <h2 className="titulo-seccion">proyectos</h2>
      <div className="lista-proyectos">
        {proyectos.map((p) => {
          const abierto = abiertos.includes(p.id)
          const push = ultimoPush(pushes, p.id)
          const pendientes = tareas.filter(
            (t) => t.proyectoId === p.id && t.estado === 'pendiente',
          ).length
          return (
            <div
              className={`tarjeta-proyecto ${p.color}${abierto ? ' abierto' : ''}`}
              key={p.id}
              role="button"
              tabIndex={0}
              aria-pressed={abierto}
              onClick={() => onAbrir(p.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onAbrir(p.id)
                }
              }}
            >
              <div className="tarjeta-fila">
                <span className="tarjeta-nombre">{p.nombre}</span>
                <span
                  className={'estado-proyecto ' + (abierto ? 'activo' : 'cerrado')}
                  role="status"
                >
                  {abierto && (
                    <span className="puntos" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                  {abierto ? 'activo' : 'cerrado'}
                </span>
              </div>
              <div className="tarjeta-fila">
                <span className="tarjeta-meta">
                  {push && (
                    <>
                      {haceTexto(push.fecha)}{' '}
                      <span
                        className={push.check === 'ok' ? 'check ok' : 'check fallo'}
                        role="img"
                        aria-label={push.check === 'ok' ? 'check correcto' : 'check con error'}
                      >
                        {push.check === 'ok' ? '✓' : '✗'}
                      </span>{' '}
                      ·{' '}
                    </>
                  )}
                  {pendientes} {pendientes === 1 ? 'tarea' : 'tareas'}
                </span>
                <span className="tarjeta-herramientas">
                  {p.herramientas.map((h, i) => (
                    <span className="icono-herr" key={i} title={titulo(h)}>
                      {CODIGOS[h.tipo]}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
