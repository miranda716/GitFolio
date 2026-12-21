// Dona de tareas pendientes: un color por proyecto, el total en el centro.
// Tocar un proyecto (en la leyenda o en su parte de la dona) filtra la lista de
// tareas; el botón "All" quita el filtro.
const COLORES = { azul: 'var(--azul)', rojo: 'var(--rojo)' }
const R = 46
const C = 2 * Math.PI * R // largo de la circunferencia
const HUECO = 3 // separación entre segmentos

export default function GraficaTareas({ tareas, proyectos, filtro, onFiltro }) {
  const total = tareas.length

  let acumulado = 0
  const partes = proyectos
    .map((p) => ({
      id: p.id,
      nombre: p.nombre,
      color: COLORES[p.color] ?? 'var(--muted)',
      n: tareas.filter((t) => t.proyectoId === p.id).length,
    }))
    .filter((p) => p.n > 0)
    .map((p) => {
      const largo = (p.n / total) * C
      const parte = { ...p, largo, inicio: acumulado, pct: Math.round((p.n / total) * 100) }
      acumulado += largo
      return parte
    })

  const descripcion = partes.map((p) => `${p.nombre} ${p.n}`).join(', ')
  const elegida = partes.find((p) => p.id === filtro)
  // tocar el proyecto ya elegido quita el filtro
  const alternar = (id) => onFiltro(filtro === id ? null : id)
  const estado = (id) => (filtro === id ? ' sel' : filtro ? ' tenue' : '')

  return (
    <aside className="tareas-grafica">
      <button
        type="button"
        className={'btn-all' + (filtro ? '' : ' activo')}
        aria-pressed={!filtro}
        onClick={() => onFiltro(null)}
      >
        All
      </button>

      <svg
        className="dona"
        viewBox="0 0 120 120"
        role="img"
        aria-label={`Tareas pendientes por proyecto: ${descripcion}. Total ${total}.`}
      >
        <circle className="anillo-fondo" cx="60" cy="60" r={R} />
        {partes.map((p) => {
          const hueco = partes.length > 1 ? HUECO : 0
          const dash = Math.max(p.largo - hueco, 0.1)
          return (
            <circle
              key={p.id}
              className={'anillo-seg' + estado(p.id)}
              cx="60"
              cy="60"
              r={R}
              stroke={p.color}
              strokeDasharray={`${dash} ${C - dash}`}
              strokeDashoffset={-(p.inicio + hueco / 2)}
              transform="rotate(-90 60 60)"
              onClick={() => alternar(p.id)}
            >
              <title>{`${p.nombre}: ${p.n} (${p.pct}%)`}</title>
            </circle>
          )
        })}
        <text className="dona-total" x="60" y="56" textAnchor="middle">
          {elegida ? elegida.n : total}
        </text>
        <text className="dona-etiqueta" x="60" y="76" textAnchor="middle">
          {elegida ? elegida.nombre : 'Total'}
        </text>
      </svg>

      <ul className="dona-leyenda">
        {partes.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              className={'dona-fila' + estado(p.id)}
              aria-pressed={filtro === p.id}
              onClick={() => alternar(p.id)}
            >
              <span className="dona-barra" style={{ background: p.color }} />
              <span className="dona-nombre">{p.nombre}</span>
              <span className="dona-cuenta">
                {p.n} · {p.pct}%
              </span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
