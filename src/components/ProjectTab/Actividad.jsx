import Pildora from '../Home/Pildora.jsx'
import { IconoMerge, IconoPush } from '../Home/HistorialPush.jsx'
import { fechaCompleta, haceTexto } from '../../lib/tiempo.js'

// Línea de tiempo de los cambios de un proyecto, del más nuevo al más viejo.
// Cada cambio es un punto en uno de dos carriles: main (izquierda) o test
// (derecha). Una curva une un punto con el anterior.
const ALTO = 56 // alto de cada fila
const ANCHO = 96 // ancho del carril
const X = { main: 22, test: 74 }
const MEDIO = ALTO / 2

function Carril({ rama, anterior }) {
  const x = X[rama]
  const xa = anterior ? X[anterior] : x
  // sale del punto anterior (media fila más arriba) y entra a este
  const camino = anterior
    ? `M ${xa} ${-MEDIO} C ${xa} 0, ${x} 0, ${x} ${MEDIO}`
    : `M ${x} 0 L ${x} ${MEDIO}`
  return (
    <svg
      className={'actividad-carril ' + rama}
      width={ANCHO}
      height={ALTO}
      viewBox={`0 0 ${ANCHO} ${ALTO}`}
      aria-hidden="true"
    >
      <line className="guia" x1="0" y1={MEDIO} x2={x} y2={MEDIO} />
      <path className="curva" d={camino} />
      <circle className="punto" cx={x} cy={MEDIO} r="4.5" />
    </svg>
  )
}

export default function Actividad({ pushes }) {
  const ordenados = [...pushes].sort((a, b) => new Date(b.fecha) - new Date(a.fecha))

  return (
    <section className="seccion">
      <h2 className="titulo-seccion">actividad</h2>
      <div className="actividad-ejes" aria-hidden="true">
        <span style={{ left: X.main }}>main</span>
        <span style={{ left: X.test }}>test</span>
      </div>
      <ol className="actividad-lista">
        {ordenados.map((p, i) => {
          const ok = p.check === 'ok'
          const titulo = p.masCommits > 0 ? `${p.titulo} +${p.masCommits}` : p.titulo
          return (
            <li className="actividad-fila" key={p.id}>
              <Carril rama={p.rama} anterior={i > 0 ? ordenados[i - 1].rama : null} />
              <span className={'push-icono ' + p.accion} title={p.accion === 'merge' ? 'Merge' : 'Push'}>
                {p.accion === 'merge' ? <IconoMerge /> : <IconoPush />}
              </span>
              <Pildora color={p.rama === 'main' ? 'var(--main)' : 'var(--test)'}>{p.rama}</Pildora>
              <span className="actividad-titulo" title={titulo}>
                {p.titulo}
                {p.masCommits > 0 && <span className="push-mas"> +{p.masCommits}</span>}
              </span>
              <span className="actividad-der">
                <time dateTime={p.fecha} title={fechaCompleta(p.fecha)}>
                  {haceTexto(p.fecha)}
                </time>
                <span className="actividad-cuenta">
                  {p.cuenta}{' '}
                  <span
                    className={ok ? 'check ok' : 'check fallo'}
                    role="img"
                    aria-label={ok ? 'check correcto' : 'check con error'}
                  >
                    {ok ? '✓' : '✗'}
                  </span>
                </span>
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
