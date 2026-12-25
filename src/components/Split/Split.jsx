import { useRef, useState } from 'react'
import Desplazable from '../Desplazable/Desplazable.jsx'
import './Split.css'

const MIN = 25
const MAX = 75
const PASO = 2

function IconoOcultar() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="1.5" y="2" width="11" height="10" rx="2" />
      <line x1="8.5" y1="2" x2="8.5" y2="12" />
    </svg>
  )
}

export default function Split({ izquierda, derecha }) {
  const contenedor = useRef(null)
  const [pct, setPct] = useState(34)
  const [oculto, setOculto] = useState(false)
  const [ampliado, setAmpliado] = useState(false)
  const [arrastrando, setArrastrando] = useState(false)

  const anchoIzq = oculto ? 100 : ampliado ? MIN : pct

  function empezar(e) {
    e.currentTarget.setPointerCapture(e.pointerId)
    setAmpliado(false)
    setArrastrando(true)
  }

  function mover(e) {
    if (!arrastrando) return
    const caja = contenedor.current.getBoundingClientRect()
    const nuevo = ((e.clientX - caja.left) / caja.width) * 100
    setPct(Math.min(MAX, Math.max(MIN, nuevo)))
  }

  function soltar() {
    setArrastrando(false)
  }

  function teclas(e) {
    if (e.key === 'ArrowLeft') setPct((p) => Math.max(MIN, p - PASO))
    if (e.key === 'ArrowRight') setPct((p) => Math.min(MAX, p + PASO))
  }

  return (
    <div
      ref={contenedor}
      className={'split' + (arrastrando ? ' arrastrando' : '')}
    >
      <div className="panel-izq" style={{ flexBasis: `calc(${anchoIzq}% - ${oculto ? 0 : 3}px)` }}>
        <Desplazable className="panel-izq-scroll">{izquierda}</Desplazable>
      </div>

      {!oculto && (
        <div
          className="divisor"
          role="separator"
          aria-orientation="vertical"
          aria-label="Cambiar el ancho de los paneles"
          tabIndex={0}
          onPointerDown={empezar}
          onPointerMove={mover}
          onPointerUp={soltar}
          onPointerCancel={soltar}
          onKeyDown={teclas}
        />
      )}

      {!oculto && (
        <div className="panel-der-caja">
          {derecha({
            ampliado,
            onAmpliar: () => setAmpliado((a) => !a),
            onOcultar: () => setOculto(true),
          })}
        </div>
      )}

      {oculto && (
        <button
          type="button"
          className="mostrar-derecho"
          onClick={() => setOculto(false)}
          title="Mostrar panel derecho"
          aria-label="Mostrar panel derecho"
        >
          <IconoOcultar />
        </button>
      )}
    </div>
  )
}
