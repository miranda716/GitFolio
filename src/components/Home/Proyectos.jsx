import { CUENTAS } from '../../data/cuentas.js'

const CODIGOS = { github: 'GH', gitlab: 'GL', cloudflare: 'CF', supabase: 'SB', claude: 'Cl' }
const NOMBRES = { github: 'GitHub', gitlab: 'GitLab', cloudflare: 'Cloudflare', supabase: 'Supabase', claude: 'Claude' }

function titulo(h) {
  return h.cuenta ? `${NOMBRES[h.tipo]} · ${CUENTAS[h.cuenta]}` : NOMBRES[h.tipo]
}

export default function Proyectos({ proyectos, abiertos, onAlternar }) {
  return (
    <section className="seccion">
      <h2 className="titulo-seccion">proyectos</h2>
      <div className="lista-proyectos">
        {proyectos.map((p) => {
          const abierto = abiertos.includes(p.id)
          return (
            <div
              className={`tarjeta-proyecto ${p.color}${abierto ? ' abierto' : ''}`}
              key={p.id}
              role="button"
              tabIndex={0}
              aria-pressed={abierto}
              onClick={() => onAlternar(p.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onAlternar(p.id)
                }
              }}
            >
              <div className="tarjeta-fila">
                <span className="tarjeta-nombre">{p.nombre}</span>
                <span
                  className={'estado-proyecto ' + (abierto ? 'activo' : 'cerrado')}
                  role="status"
                >
                  {abierto && (
                    <span className="puntos" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                  {abierto ? 'activo' : 'cerrado'}
                </span>
              </div>
              <div className="tarjeta-fila">
                <span className="tarjeta-meta">{[...p.etiquetas, ...p.lenguajes].join(' · ')}</span>
                <span className="tarjeta-herramientas">
                  {p.herramientas.map((h, i) => (
                    <span className="icono-herr" key={i} title={titulo(h)}>
                      {CODIGOS[h.tipo]}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
