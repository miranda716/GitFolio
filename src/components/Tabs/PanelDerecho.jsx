import ProjectTab from '../ProjectTab/ProjectTab.jsx'
import './PanelDerecho.css'

function IconoAmpliar() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="1.5" y="2" width="11" height="10" rx="2" />
    </svg>
  )
}

function IconoOcultar() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="1.5" y="2" width="11" height="10" rx="2" />
      <line x1="8.5" y1="2" x2="8.5" y2="12" />
    </svg>
  )
}

export default function PanelDerecho({
  ampliado,
  onAmpliar,
  onOcultar,
  proyectos,
  abiertas,
  activa,
  onActivar,
  onCerrar,
  pushes,
  tareas,
}) {
  const proyecto = (id) => proyectos.find((p) => p.id === id)
  const proyectoActivo = activa ? proyecto(activa) : null

  return (
    <section className="panel-der">
      <header className="barra-pestanas">
        <div className="pestanas" role="tablist" aria-label="Proyectos abiertos">
          {abiertas.map((id) => {
            const p = proyecto(id)
            const esActiva = id === activa
            return (
              <div
                className={'pestana ' + p.color + (esActiva ? ' activa' : '')}
                key={id}
              >
                <button
                  type="button"
                  role="tab"
                  id={`pestana-${id}`}
                  aria-selected={esActiva}
                  aria-controls="contenido-pestana"
                  className="pestana-boton"
                  onClick={() => onActivar(id)}
                >
                  <span className="pestana-icono" aria-hidden="true" />
                  <span className="pestana-nombre">{p.nombre}</span>
                </button>
                {esActiva && (
                  <button
                    type="button"
                    className="pestana-cerrar"
                    onClick={() => onCerrar(id)}
                    title={`Cerrar ${p.nombre}`}
                    aria-label={`Cerrar ${p.nombre}`}
                  >
                    ✕
                  </button>
                )}
              </div>
            )
          })}
        </div>
        <div className="barra-botones">
          <button
            type="button"
            className="icono-btn"
            onClick={onAmpliar}
            aria-pressed={ampliado}
            title={ampliado ? 'Reducir panel' : 'Ampliar panel'}
            aria-label={ampliado ? 'Reducir panel' : 'Ampliar panel'}
          >
            <IconoAmpliar />
          </button>
          <button
            type="button"
            className="icono-btn"
            onClick={onOcultar}
            title="Ocultar panel"
            aria-label="Ocultar panel"
          >
            <IconoOcultar />
          </button>
        </div>
      </header>

      {proyectoActivo ? (
        <div
          className="contenido-pestana"
          id="contenido-pestana"
          role="tabpanel"
          aria-labelledby={`pestana-${proyectoActivo.id}`}
        >
          <ProjectTab
            key={proyectoActivo.id}
            proyecto={proyectoActivo}
            proyectos={proyectos}
            pushes={pushes.filter((x) => x.proyectoId === proyectoActivo.id)}
            tareas={tareas.filter((t) => t.proyectoId === proyectoActivo.id)}
          />
        </div>
      ) : (
        <div className="vacio">
          <p>Ningún proyecto abierto — Elige uno de la lista</p>
        </div>
      )}
    </section>
  )
}
