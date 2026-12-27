import { useRef, useState } from 'react'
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
          <span className="ptarea-dias" style={{ color: colorContador(dias) }}>
            <IconoCalendario />
            {etiquetaDias(dias)}
          </span>
        </span>
      </button>
    </li>
  )
}

// "25 dic, 3:02 p. m."
function fechaNota(fecha) {
  return new Date(fecha).toLocaleString('es-CO', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function DetalleTarea({ tarea, onCambiar, onCerrar }) {
  const [texto, setTexto] = useState('')
  const cajaRef = useRef(null)
  const notas = tarea.notas ?? []

  function guardar() {
    const limpio = texto.trim()
    if (!limpio) return
    const ahora = new Date().toISOString()
    onCambiar({
      notas: [...notas, { id: `n${Date.now()}`, texto: limpio, fecha: ahora }],
      actualizada: ahora,
    })
    setTexto('')
    if (cajaRef.current) cajaRef.current.style.height = 'auto'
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
        <button type="button" className="pdetalle-cerrar" onClick={onCerrar} aria-label="Cerrar el detalle">
          ×
        </button>
      </div>

      <div className="pnotas">
        <span className="pnotas-etiqueta">notas</span>
        {notas.length === 0 ? (
          <p className="ptareas-vacia">Aún no hay notas.</p>
        ) : (
          <ul className="pnotas-lista">
            {notas.map((n) => (
              <li className="pnota" key={n.id}>
                <span className="pnota-texto">{n.texto}</span>
                <span className="pnota-fecha">{fechaNota(n.fecha)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="peditor">
        <textarea
          ref={cajaRef}
          rows={1}
          value={texto}
          placeholder="Escribe una nota"
          onChange={(e) => {
            setTexto(e.target.value)
            // crece con el texto, como en un chat
            e.target.style.height = 'auto'
            e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`
          }}
          onKeyDown={(e) => {
            // Enter guarda, Shift+Enter hace un salto de línea
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              guardar()
            }
          }}
          aria-label="Nueva nota"
        />
        <button type="button" className="pguardar" onClick={guardar} title="Guardar" aria-label="Guardar nota">
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
          </svg>
        </button>
      </div>
    </div>
  )
}

// ---------- tareas del proyecto ----------
// Provisional (fase 1): se guardan solo mientras la pestaña está abierta.
export default function TareasProyecto({ tareas }) {
  const [lista, setLista] = useState(() =>
    tareas
      .filter((t) => t.estado === 'pendiente')
      .map((t) => ({
        ...t,
        notas: t.descripcion
          ? [{ id: `${t.id}-0`, texto: t.descripcion, fecha: t.creada }]
          : [],
      })),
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
      { id, titulo: texto, estado: 'pendiente', creada: ahora, actualizada: ahora, notas: [] },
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
        <button
          type="button"
          className="ptarea-mas"
          onClick={() => (creando ? cancelar() : setCreando(true))}
          title={creando ? 'Cancelar' : 'Crear tarea'}
          aria-label={creando ? 'Cancelar' : 'Crear tarea'}
        >
          {creando ? '×' : '+'}
        </button>
        <div className={`ptareas-cuerpo${tarea ? ' con-detalle' : ''}`}>
          <div className="ptareas-columna">
            {creando && (
              <div className="ptarea-crear nueva">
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
          </div>

          {tarea && (
            <DetalleTarea
              key={tarea.id}
              tarea={tarea}
              onCambiar={(c) => cambiar(tarea.id, c)}
              onCerrar={() => setElegida(null)}
            />
          )}
        </div>
      </div>
    </section>
  )
}
