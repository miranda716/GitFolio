import { useState } from 'react'
import GraficaTareas from './GraficaTareas.jsx'
import {
  colorContador,
  diasSinActualizar,
  etiquetaDias,
  fechaCompleta,
  haceTexto,
} from '../../lib/tiempo.js'

const POR_PAGINA = 3 // filas visibles a la vez en el carrusel

const TRAZO = {
  width: 14,
  height: 14,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

function IconoReloj() {
  return (
    <svg {...TRAZO}>
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.8V8l2.2 1.4" />
    </svg>
  )
}

function IconoCalendario() {
  return (
    <svg {...TRAZO}>
      <rect x="2.5" y="3.5" width="11" height="10" rx="2" />
      <path d="M2.5 6.8h11M5.6 2v3M10.4 2v3" />
    </svg>
  )
}

function Flecha({ lado }) {
  return (
    <svg {...TRAZO} width="12" height="12">
      <path d={lado === 'izq' ? 'M10 3.5L5.5 8l4.5 4.5' : 'M6 3.5L10.5 8 6 12.5'} />
    </svg>
  )
}

export default function Tareas({ tareas, proyectos }) {
  const [pagina, setPagina] = useState(0)
  const [direccion, setDireccion] = useState('sig')
  const [filtro, setFiltro] = useState(null) // id de proyecto, o null = todas

  const proyecto = (id) => proyectos.find((p) => p.id === id)
  // solo pendientes, de todos los proyectos, de la más nueva a la más vieja
  const pendientes = tareas
    .filter((t) => t.estado === 'pendiente')
    .sort((a, b) => new Date(b.creada) - new Date(a.creada))

  // si el proyecto filtrado ya no tiene pendientes, se vuelven a mostrar todas
  const filtroActivo = pendientes.some((t) => t.proyectoId === filtro) ? filtro : null
  const lista = filtroActivo
    ? pendientes.filter((t) => t.proyectoId === filtroActivo)
    : pendientes

  // si se completan tareas y sobran páginas, se vuelve a la última
  const paginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA))
  const actual = Math.min(pagina, paginas - 1)
  const visibles = lista.slice(actual * POR_PAGINA, (actual + 1) * POR_PAGINA)
  const inicio = actual * POR_PAGINA + 1
  const fin = actual * POR_PAGINA + visibles.length

  const ir = (n, dir) => {
    setDireccion(dir)
    setPagina(n)
  }
  const siguiente = () => ir((actual + 1) % paginas, 'sig')
  const anterior = () => ir((actual - 1 + paginas) % paginas, 'ant')
  const irA = (n) => ir(n, n > actual ? 'sig' : 'ant')
  // al cambiar de filtro se vuelve a la primera página
  const filtrar = (id) => {
    setDireccion('sig')
    setPagina(0)
    setFiltro(id)
  }

  return (
    <section className="seccion seccion-borde">
      <div
        className="tareas-panel"
        role="region"
        aria-roledescription="carrusel"
        aria-label="Tareas pendientes"
      >
        <h2 className="titulo-borde">tareas pendientes</h2>

        {pendientes.length === 0 ? (
          <p className="sin-tareas">No hay tareas pendientes.</p>
        ) : (
          <>
            <div className="tareas-cuerpo">
              <ul
                key={`${filtroActivo}-${actual}`}
                className={'lista-tareas ' + direccion + (paginas > 1 ? ' paginado' : '')}
              >
                {visibles.map((t) => {
                  const p = proyecto(t.proyectoId)
                  const dias = diasSinActualizar(t.actualizada)
                  return (
                    <li className="tarea-fila" key={t.id}>
                      <span className={'tarea-barra ' + p?.color} aria-hidden="true" />
                      <div className="tarea-centro">
                        <div className="tarea-titulo">{t.titulo}</div>
                        <div className="tarea-pie">
                          <span className="tarea-proyecto">{p?.nombre}</span>
                          <span className="tarea-datos">
                            <span className="tarea-dato" title={fechaCompleta(t.creada)}>
                              <IconoReloj />
                              {haceTexto(t.creada)}
                            </span>
                            <span className="tarea-sep" aria-hidden="true" />
                            <span
                              className="tarea-dato"
                              style={{ color: colorContador(dias) }}
                              title={`Última actualización: ${fechaCompleta(t.actualizada)}`}
                            >
                              <IconoCalendario />
                              {etiquetaDias(dias)}
                            </span>
                          </span>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>

              {paginas > 1 && (
                <div className="carrusel-barra">
                  <div className="carrusel-caja">
                    <button
                      type="button"
                      className="carrusel-btn"
                      onClick={anterior}
                      aria-label="Tareas anteriores"
                    >
                      <Flecha lado="izq" />
                    </button>
                    <div className="carrusel-puntos">
                      {Array.from({ length: paginas }, (_, i) => (
                        <button
                          key={i}
                          type="button"
                          className={'punto-pag' + (i === actual ? ' activo' : '')}
                          onClick={() => irA(i)}
                          aria-label={`Ir a la página ${i + 1} de ${paginas}`}
                          aria-current={i === actual}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      className="carrusel-btn"
                      onClick={siguiente}
                      aria-label="Tareas siguientes"
                    >
                      <Flecha lado="der" />
                    </button>
                  </div>
                  <span className="carrusel-cuenta" aria-live="polite">
                    Tareas {inicio === fin ? inicio : `${inicio}–${fin}`} de {lista.length}
                  </span>
                </div>
              )}

              <GraficaTareas
                tareas={pendientes}
                proyectos={proyectos}
                filtro={filtroActivo}
                onFiltro={filtrar}
              />
            </div>
          </>
        )}
      </div>
    </section>
  )
}
