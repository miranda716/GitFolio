import { useState } from 'react'
import Desplazable from '../Desplazable/Desplazable.jsx'
import ProjectTab from '../ProjectTab/ProjectTab.jsx'
import './PanelDerecho.css'

const ICONO = {
  width: 14,
  height: 14,
  viewBox: '0 0 14 14',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  'aria-hidden': true,
}

// vista 1x1: panel izquierdo y panel derecho (2 columnas)
function IconoVista1x1() {
  return (
    <svg {...ICONO}>
      <rect x="1.5" y="2" width="11" height="10" rx="2" />
      <line x1="7" y1="2" x2="7" y2="12" />
    </svg>
  )
}

// vista 1x2: panel izquierdo y dos proyectos lado a lado (3 columnas)
function IconoVista1x2() {
  return (
    <svg {...ICONO}>
      <rect x="1.5" y="2" width="11" height="10" rx="2" />
      <line x1="5.2" y1="2" x2="5.2" y2="12" />
      <line x1="8.8" y1="2" x2="8.8" y2="12" />
    </svg>
  )
}

function IconoOcultar() {
  return (
    <svg {...ICONO}>
      <rect x="1.5" y="2" width="11" height="10" rx="2" />
      <line x1="8.5" y1="2" x2="8.5" y2="12" />
    </svg>
  )
}

export default function PanelDerecho({
  onOcultar,
  proyectos,
  abiertas,
  activa,
  vista,
  segunda,
  onVista,
  onActivar,
  onCerrar,
  onMover,
  pushes,
  tareas,
}) {
  // Arrastre para reordenar: pestaña que se arrastra y pestaña sobre la que está
  const [arrastrada, setArrastrada] = useState(null)
  const [sobre, setSobre] = useState(null)

  const proyecto = (id) => proyectos.find((p) => p.id === id)
  const dividida = vista === '1x2'

  // Proyectos a la vista: en 1x1 solo la activa; en 1x2 la pestaña 1 (fija) y la columna 2
  const columnas = dividida
    ? [abiertas[0] ?? null, segunda]
    : [activa]
  const aLaVista = (id) => columnas.includes(id)

  const terminarArrastre = () => {
    setArrastrada(null)
    setSobre(null)
  }

  // La marca de destino va del lado hacia el que se mueve la pestaña
  const ladoDestino = (id) => {
    if (arrastrada === null || sobre !== id || arrastrada === id) return ''
    return abiertas.indexOf(arrastrada) < abiertas.indexOf(id) ? ' sobre-der' : ' sobre-izq'
  }

  return (
    <section className="panel-der">
      <header className="barra-pestanas">
        <div className="pestanas-zona">
          {abiertas.length > 0 && (
            <div className="pestanas" role="tablist" aria-label="Proyectos abiertos">
              {abiertas.map((id) => {
                const p = proyecto(id)
                const esActiva = aLaVista(id)
                // en 1x2 la pestaña 1 es fija: no se arrastra ni recibe otra encima
                const fija = dividida && abiertas[0] === id
                return (
                  <div
                    className={
                      'pestana ' + p.color + (esActiva ? ' activa' : '') +
                      (arrastrada === id ? ' arrastrada' : '') + ladoDestino(id)
                    }
                    key={id}
                    draggable={!fija}
                    onDragStart={(e) => {
                      if (fija) return e.preventDefault()
                      e.dataTransfer.effectAllowed = 'move'
                      e.dataTransfer.setData('text/plain', id)
                      setArrastrada(id)
                    }}
                    onDragOver={(e) => {
                      if (arrastrada === null || fija) return
                      e.preventDefault()
                      e.dataTransfer.dropEffect = 'move'
                      if (sobre !== id) setSobre(id)
                    }}
                    onDrop={(e) => {
                      e.preventDefault()
                      if (arrastrada !== null && !fija && arrastrada !== id) onMover(arrastrada, id)
                      terminarArrastre()
                    }}
                    onDragEnd={terminarArrastre}
                  >
                    <button
                      type="button"
                      role="tab"
                      id={`pestana-${id}`}
                      aria-selected={esActiva}
                      aria-controls={`contenido-${id}`}
                      className="pestana-boton"
                      onClick={() => onActivar(id)}
                    >
                      <span className="pestana-icono" aria-hidden="true" />
                      <span className="pestana-nombre">{p.nombre}</span>
                    </button>
                    <button
                      type="button"
                      className="pestana-cerrar"
                      onClick={() => onCerrar(id)}
                      title={`Cerrar ${p.nombre}`}
                      aria-label={`Cerrar ${p.nombre}`}
                    />
                  </div>
                )
              })}
            </div>
          )}
        </div>
        <div className="barra-botones">
          <div className="vista" role="group" aria-label="Vista del panel de trabajo">
            <button
              type="button"
              className={'vista-b' + (!dividida ? ' on' : '')}
              aria-pressed={!dividida}
              onClick={() => onVista('1x1')}
              title="Vista 1x1: panel izquierdo y derecho"
              aria-label="Vista 1x1"
            >
              <IconoVista1x1 />
            </button>
            <button
              type="button"
              className={'vista-b' + (dividida ? ' on' : '')}
              aria-pressed={dividida}
              onClick={() => onVista('1x2')}
              title="Vista 1x2: dos proyectos lado a lado"
              aria-label="Vista 1x2"
            >
              <IconoVista1x2 />
            </button>
          </div>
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

      {abiertas.length > 0 ? (
        <div className="columnas">
          {columnas.map((id, n) => {
            const p = id ? proyecto(id) : null
            if (!p) {
              return (
                <div className="columna vacio" key={`vacia-${n}`}>
                  <p>Elige otro proyecto de la lista o una pestaña de arriba</p>
                </div>
              )
            }
            return (
              <Desplazable
                className="columna"
                color={p.color}
                id={`contenido-${id}`}
                role="tabpanel"
                aria-labelledby={`pestana-${id}`}
                key={id}
              >
                <ProjectTab
                  proyecto={p}
                  proyectos={proyectos}
                  pushes={pushes.filter((x) => x.proyectoId === id)}
                  tareas={tareas.filter((t) => t.proyectoId === id)}
                />
              </Desplazable>
            )
          })}
        </div>
      ) : (
        <div className="vacio">
          <p>Ningún proyecto abierto — Elige uno de la lista</p>
        </div>
      )}
    </section>
  )
}
