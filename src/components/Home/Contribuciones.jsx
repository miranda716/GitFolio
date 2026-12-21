import { useEffect, useRef, useState } from 'react'
import { CONTRIBUCIONES } from '../../data/contribuciones.js'
import { claveDia } from '../../lib/tiempo.js'
import IconoHerramienta from './IconoHerramienta.jsx'

const CELDA = 11
const HUECO = 3
const PASO = CELDA + HUECO
const ANCHO_DIAS = 30 // columna con "Lun", "Mié", "Vie"
const RELLENO = 38 // padding + borde de la tarjeta
const DIA = 86400000
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

const GRAFICAS = [
  { cuenta: 'cmirandagarces33', plataforma: 'github', etiqueta: 'GitHub', color: 'verde' },
  { cuenta: 'miranda716', plataforma: 'github', etiqueta: 'GitHub', color: 'verde' },
  { cuenta: 'miranda716', plataforma: 'gitlab', etiqueta: 'GitLab', color: 'naranja' },
]

// día → cantidad, una vez por gráfica
const MAPAS = GRAFICAS.map(
  (g) =>
    new Map(
      CONTRIBUCIONES.filter((c) => c.cuenta === g.cuenta && c.plataforma === g.plataforma).map(
        (c) => [c.dia, c.cantidad]
      )
    )
)

function nivel(n) {
  if (n === 0) return 0
  if (n <= 2) return 1
  if (n <= 5) return 2
  if (n <= 9) return 3
  return 4
}

function armarSemanas(porDia, semanas) {
  const hoy = new Date()
  hoy.setHours(12, 0, 0, 0)
  const claveHoy = claveDia(hoy)
  const domingoActual = new Date(hoy.getTime() - hoy.getDay() * DIA)
  const resultado = []
  for (let s = semanas - 1; s >= 0; s--) {
    const inicio = new Date(domingoActual.getTime() - s * 7 * DIA)
    const dias = []
    for (let d = 0; d < 7; d++) {
      const fecha = new Date(inicio.getTime() + d * DIA)
      const clave = claveDia(fecha)
      dias.push(clave > claveHoy ? null : { fecha, clave, cantidad: porDia.get(clave) ?? 0 })
    }
    resultado.push(dias)
  }
  return resultado
}

function etiquetasMeses(semanas) {
  const lista = []
  semanas.forEach((dias, idx) => {
    const mes = dias[0].fecha.getMonth()
    const anterior = idx > 0 ? semanas[idx - 1][0].fecha.getMonth() : null
    if (idx === 0 || mes !== anterior) {
      const ultima = lista[lista.length - 1]
      if (ultima && idx - ultima.idx < 3) {
        if (ultima.idx === 0) lista.pop()
        else return
      }
      lista.push({ idx, texto: MESES[mes] })
    }
  })
  return lista
}

function useSemanasVisibles(ref) {
  const [semanas, setSemanas] = useState(26)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const calcular = () => {
      const libre = el.clientWidth - RELLENO - ANCHO_DIAS - 6
      setSemanas(Math.max(8, Math.min(53, Math.floor((libre + HUECO) / PASO))))
    }
    calcular()
    const ro = new ResizeObserver(calcular)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return semanas
}

function Grafica({ def, porDia, semanas }) {
  const columnas = armarSemanas(porDia, semanas)
  const meses = etiquetasMeses(columnas)
  const total = columnas.flat().reduce((suma, d) => suma + (d ? d.cantidad : 0), 0)

  return (
    <div className={`grafica ${def.color}`}>
      <div className="grafica-cabecera">
        <span className="grafica-nombre">{def.cuenta}</span>
        <span className="grafica-etiqueta" role="img" aria-label={def.etiqueta} title={def.etiqueta}>
          <IconoHerramienta tipo={def.plataforma} />
        </span>
      </div>

      <div className="grafica-cuerpo">
        <div className="dias-semana" aria-hidden="true">
          {['', 'Lun', '', 'Mié', '', 'Vie', ''].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
        <div>
          <div
            className="meses"
            aria-hidden="true"
            style={{ gridTemplateColumns: `repeat(${semanas}, ${CELDA}px)` }}
          >
            {meses.map((m) => (
              <span key={m.idx} style={{ gridColumn: m.idx + 1 }}>
                {m.texto}
              </span>
            ))}
          </div>
          <div className="celdas">
            {columnas.flat().map((d, i) =>
              d ? (
                <span
                  key={i}
                  className={`celda n${nivel(d.cantidad)}`}
                  title={`${d.cantidad} ${d.cantidad === 1 ? 'contribución' : 'contribuciones'} · ${d.fecha.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })}`}
                />
              ) : (
                <span key={i} className="celda fuera" />
              )
            )}
          </div>
        </div>
      </div>

      <div className="grafica-pie">
        <span>
          {total} contribuciones · últimas {semanas} semanas
        </span>
        <span className="leyenda">
          Menos
          {[0, 1, 2, 3, 4].map((n) => (
            <i key={n} className={`celda n${n}`} />
          ))}
          Más
        </span>
      </div>
    </div>
  )
}

export default function Contribuciones() {
  const ref = useRef(null)
  const semanas = useSemanasVisibles(ref)

  return (
    <section className="seccion">
      <h2 className="titulo-seccion">contribuciones</h2>
      <div className="graficas" ref={ref}>
        {GRAFICAS.map((g, i) => (
          <Grafica key={g.cuenta + g.plataforma} def={g} porDia={MAPAS[i]} semanas={semanas} />
        ))}
      </div>
    </section>
  )
}
