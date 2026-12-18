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

export default function PanelDerecho({ ampliado, onAmpliar, onOcultar }) {
  return (
    <section className="panel-der">
      <header className="barra-pestanas">
        <div className="pestanas" />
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
      <div className="vacio">
        <p>Ningún proyecto abierto — Elige uno de la lista</p>
      </div>
    </section>
  )
}
