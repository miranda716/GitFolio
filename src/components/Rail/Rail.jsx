import './Rail.css'

export default function Rail({ tema, onTema }) {
  const etiquetaTema =
    tema === 'oscuro' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'

  return (
    <nav className="rail" aria-label="Barra lateral">
      <button type="button" className="burbuja" title="Buscar" aria-label="Buscar">
        bus
      </button>
      <button type="button" className="burbuja" title="Calendario" aria-label="Calendario">
        cal
      </button>
      <button
        type="button"
        className="burbuja"
        onClick={onTema}
        title={etiquetaTema}
        aria-label={etiquetaTema}
      >
        tema
      </button>
    </nav>
  )
}
