import { useEffect, useRef } from 'react'
import './Desplazable.css'

// Zona con scroll vertical sin la barra del navegador. En su lugar muestra una
// cápsula pequeña y centrada junto al borde que indica la posición.
//   - Aparece al desplazar o al pasar el cursor, y solo si hay algo que desplazar.
//   - `color`: 'azul' | 'rojo' (color del proyecto); sin color usa el gris del tema.
// El resto de las props (id, role, aria-*) van al contenedor.
export default function Desplazable({ color, className = '', children, ...resto }) {
  const area = useRef(null)
  const caja = useRef(null)
  const pista = useRef(null)
  const pastilla = useRef(null)

  useEffect(() => {
    const el = area.current
    const root = caja.current
    const trk = pista.current
    const th = pastilla.current
    let timer

    function pintar() {
      const hay = el.scrollHeight > el.clientHeight + 1
      root.dataset.hay = hay ? 'si' : 'no'
      if (!hay) return
      const h = trk.clientHeight
      const alto = Math.max(14, h * (el.clientHeight / el.scrollHeight))
      const max = el.scrollHeight - el.clientHeight
      const y = max > 0 ? (el.scrollTop / max) * (h - alto) : 0
      th.style.height = alto + 'px'
      th.style.transform = `translateY(${y}px)`
    }

    function alDesplazar() {
      pintar()
      root.classList.add('desplazando')
      clearTimeout(timer)
      timer = setTimeout(() => root.classList.remove('desplazando'), 900)
    }

    pintar()
    el.addEventListener('scroll', alDesplazar, { passive: true })
    // el contenido cambia de alto (pestañas, tareas, carruseles) y la zona cambia de tamaño
    const ro = new ResizeObserver(pintar)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => {
      el.removeEventListener('scroll', alDesplazar)
      ro.disconnect()
      clearTimeout(timer)
    }
  }, [])

  return (
    <div ref={caja} className={`desplazable ${color ?? ''} ${className}`} data-hay="no" {...resto}>
      <div ref={area} className="desplazable-area">
        <div className="desplazable-contenido">{children}</div>
      </div>
      <div ref={pista} className="desplazable-pista" aria-hidden="true">
        <div ref={pastilla} className="desplazable-pastilla" />
      </div>
    </div>
  )
}
