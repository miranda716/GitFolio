import { useState } from 'react'
import Pildora from '../Home/Pildora.jsx'
import { colorContador, diasSinActualizar, etiquetaDias, haceTexto } from '../../lib/tiempo.js'

// "hace 35 minutos", "hace 1 hora", "hace 2 días" (cuenta desde que se creó la tarea)
function haceDesdeCreacion(fecha) {
  const dias = diasSinActualizar(fecha)
  if (dias < 1) return haceTexto(fecha)
  return dias === 1 ? 'hace 1 día' : `hace ${dias} días`
}

function IconoReloj() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.5V8l2.2 1.4" />
    </svg>
  )
}

function IconoCalendario() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <rect x="2.5" y="3.5" width="11" height="10" rx="2" />
      <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" />
    </svg>
  )
}

function TarjetaTarea({ tarea, activa, onElegir }) {
  const dias = diasSinActualizar(tarea.actualizada)
  return (
    <li>
      <button
        type="button"
        className={`ptarea${activa ? ' activa' : ''}`}
        onClick={onElegir}
        aria-pressed={activa}
      >
        <span className="ptarea-titulo">{tarea.titulo}</span>
        <span className="ptarea-meta">
          <span className="ptarea-hace">
            <IconoReloj />
            {haceDesdeCreacion(tarea.creada)}
          </span>
          <span className="ptarea-dias">
            <IconoCalendario />
            <Pildora color={colorContador(dias)}>{etiquetaDias(dias)}</Pildora>
          </span>
        </span>
      </button>
    </li>
  )
}

function DetalleTarea({ tarea, onCambiar, onCerrar }) {
  const [nota, setNota] = useState('')

  function agregarNota() {
    const texto = nota.trim()
    if (!texto) return
    const ahora = new Date().toISOString()
    onCambiar({
      notas: [...(tarea.notas ?? []), { id: `n${Date.now()}`, texto, fecha: ahora }],
      actualizada: ahora,
    })
    setNota('')
  }

  return (
    <div className="pdetalle">
      <div className="pdetalle-cabecera">
        <input
          className="pdetalle-titulo"
          value={tarea.titulo}
          onChange={(e) => onCambiar({ titulo: e.target.value })}
          onBlur={() => onCambiar({ actualizada: new Date().toISOString() })}
          aria-label="Título de la tarea"
        />
        <button type="button" className="enlace" onClick={onCerrar}>
          cerrar
        </button>
      </div>

      <div className="pops">
        <span className="pops-etiqueta">Ops</span>
        <textarea
          className="pops-texto"
          rows={4}
          value={tarea.descripcion ?? ''}
          placeholder="Escribe aquí la descripción de la tarea"
          onChange={(e) => onCambiar({ descripcion: e.target.value })}
          onBlur={() => onCambiar({ actualizada: new Date().toISOString() })}
          aria-label="Descripción de la tarea (Ops)"
        />
      </div>

      <div className="pnotas">
        <p className="pnotas-titulo">notas</p>
        {(tarea.notas ?? []).length === 0 ? (
          <p className="ptareas-vacia">Aún no hay notas.</p>
        ) : (
          <ul className="pnotas-lista">
            {tarea.notas.map((n) => (
              <li className="pnota" key={n.id}>
                <span className="pnota-fecha">{haceTexto(n.fecha)}</span>
                <span className="pnota-texto">{n.texto}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="pnotas-nueva">
          <input
            value={nota}
            placeholder="Agregar una nota"
            onChange={(e) => setNota(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && agregarNota()}
            aria-label="Nueva nota"
          />
          <button type="button" className="enlace" onClick={agregarNota}>
            agregar
          </button>
          {/* Sin acción por ahora: las imágenes llegan con la fase 2 */}
          <button type="button" className="enlace" disabled title="Llega en la fase 2">
            + imagen
          </button>
        </div>
      </div>
    </div>
  )
}

// ---------- tareas del proyecto ----------
// Provisional (fase 1): se guardan solo mientras la pestaña está abierta.
export default function TareasProyecto({ tareas }) {
  const [lista, setLista] = useState(() =>
    tareas.filter((t) => t.estado === 'pendiente'),
  )
  const [elegida, setElegida] = useState(null)
  const [creando, setCreando] = useState(false)
  const [titulo, setTitulo] = useState('')

  const ordenadas = [...lista].sort((a, b) => new Date(b.creada) - new Date(a.creada))
  const tarea = lista.find((t) => t.id === elegida)

  function cambiar(id, cambios) {
    setLista((l) => l.map((t) => (t.id === id ? { ...t, ...cambios } : t)))
  }

  function crear() {
    const texto = titulo.trim()
    if (!texto) return
    const ahora = new Date().toISOString()
    const id = `nueva-${Date.now()}`
    setLista((l) => [
      ...l,
      { id, titulo: texto, descripcion: '', estado: 'pendiente', creada: ahora, actualizada: ahora, notas: [] },
    ])
    setElegida(id)
    setTitulo('')
    setCreando(false)
  }

  function cancelar() {
    setTitulo('')
    setCreando(false)
  }

  return (
    <section className="seccion">
      <div className="lista-push ptareas">
        <h2 className="titulo-borde">tareas</h2>
        <div className="ptareas-barra">
          <button
            type="button"
            className="enlace"
            onClick={() => setCreando(true)}
            disabled={creando}
          >
            + crear
          </button>
        </div>

        {creando && (
          <div className="ptarea-nueva">
            <input
              autoFocus
              value={titulo}
              placeholder="Título de la tarea"
              onChange={(e) => setTitulo(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') crear()
                if (e.key === 'Escape') cancelar()
              }}
              aria-label="Título de la nueva tarea"
            />
            <button type="button" className="enlace" onClick={crear}>
              crear
            </button>
            <button type="button" className="enlace" onClick={cancelar}>
              cancelar
            </button>
          </div>
        )}

        {ordenadas.length === 0 && !creando ? (
          <p className="ptareas-vacia">No hay tareas pendientes.</p>
        ) : (
          <ul className="ptareas-lista">
            {ordenadas.map((t) => (
              <TarjetaTarea
                key={t.id}
                tarea={t}
                activa={t.id === elegida}
                onElegir={() => setElegida(t.id === elegida ? null : t.id)}
              />
            ))}
          </ul>
        )}

        {tarea && (
          <DetalleTarea
            tarea={tarea}
            onCambiar={(c) => cambiar(tarea.id, c)}
            onCerrar={() => setElegida(null)}
          />
        )}
      </div>
    </section>
  )
}
