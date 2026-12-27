import { useEffect, useRef, useState } from 'react'
import { DOCUMENTOS } from '../../data/documentos.js'
import { renderMarkdown } from '../../lib/markdown.jsx'
import './VisorArchivo.css'

export function IconoMarkdown({ tamano = 16 }) {
  return (
    <svg viewBox="0 0 16 16" width={tamano} height={tamano} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1.5" y="3.5" width="13" height="9" rx="2" />
      <path d="M4 10V6l2 2.500L8 6v4M10.500 6v4M9 8.500l1.500 1.500L12 8.500" />
    </svg>
  )
}

// Lectura de un archivo .md: solo lectura, con el texto ya con formato.
export default function VisorArchivo({ proyecto, nombre }) {
  const texto = DOCUMENTOS[`${proyecto.id}/${nombre}`]
  const [copiado, setCopiado] = useState(false)
  const temporizador = useRef(null)

  useEffect(() => () => clearTimeout(temporizador.current), [])

  function copiar() {
    navigator.clipboard?.writeText(texto ?? '').then(
      () => {
        setCopiado(true)
        clearTimeout(temporizador.current)
        temporizador.current = setTimeout(() => setCopiado(false), 1600)
      },
      () => {},
    )
  }

  return (
    <article className="visor">
      <div className="visor-panel">
        <header className="visor-cabecera">
          <IconoMarkdown />
          <span className="visor-nombre">{nombre}</span>
          <span className="visor-de">· de {proyecto.nombre}</span>
          <button type="button" className="enlace visor-copiar" onClick={copiar} disabled={!texto}>
            {copiado ? 'copiado ✓' : 'copiar'}
          </button>
        </header>
        {texto ? (
          <div className="visor-cuerpo">{renderMarkdown(texto)}</div>
        ) : (
          <p className="visor-vacio">Este archivo aún no tiene texto de ejemplo.</p>
        )}
      </div>
    </article>
  )
}
