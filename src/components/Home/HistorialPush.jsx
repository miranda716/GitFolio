import Pildora from './Pildora.jsx'
import { tiempoRelativo } from '../../lib/tiempo.js'

export default function HistorialPush({ pushes, proyectos }) {
  const nombre = (id) => proyectos.find((p) => p.id === id)?.nombre ?? id
  const ordenados = [...pushes].sort((a, b) => new Date(b.fecha) - new Date(a.fecha))

  return (
    <section className="seccion">
      <h2 className="titulo-seccion">historial de push</h2>
      <div className="lista-push">
        {ordenados.map((p) => {
          const ok = p.check === 'ok'
          return (
            <div className="fila-push" key={p.id}>
              <div className="push-arriba">
                <span className="push-titulo">
                  {p.titulo}
                  {p.masCommits > 0 && <span className="push-mas"> +{p.masCommits}</span>}
                </span>
                <span className="push-derecha">
                  <span className="push-tiempo">{tiempoRelativo(p.fecha)}</span>
                  <span
                    className={ok ? 'check ok' : 'check fallo'}
                    role="img"
                    aria-label={ok ? 'check correcto' : 'check con error'}
                  >
                    {ok ? '✓' : '✗'}
                  </span>
                </span>
              </div>
              <div className="push-abajo">
                <span>{nombre(p.proyectoId)}</span>
                <Pildora color={p.rama === 'main' ? 'var(--main)' : 'var(--test)'}>{p.rama}</Pildora>
                <span>{p.cuenta}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
