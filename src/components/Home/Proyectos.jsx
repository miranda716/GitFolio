import { CUENTAS } from '../../data/cuentas.js'

const CODIGOS = { github: 'GH', gitlab: 'GL', cloudflare: 'CF', supabase: 'SB', claude: 'Cl' }
const NOMBRES = { github: 'GitHub', gitlab: 'GitLab', cloudflare: 'Cloudflare', supabase: 'Supabase', claude: 'Claude' }

function titulo(h) {
  return h.cuenta ? `${NOMBRES[h.tipo]} · ${CUENTAS[h.cuenta]}` : NOMBRES[h.tipo]
}

export default function Proyectos({ proyectos }) {
  return (
    <section className="seccion">
      <h2 className="titulo-seccion">proyectos</h2>
      <div className="lista-proyectos">
        {proyectos.map((p) => (
          <article className="tarjeta-proyecto" key={p.id}>
            <div className="tarjeta-texto">
              <h3 className="tarjeta-nombre">{p.nombre}</h3>
              <p className="tarjeta-meta">{[...p.etiquetas, ...p.lenguajes].join(' · ')}</p>
            </div>
            <div className="tarjeta-herramientas">
              {p.herramientas.map((h, i) => (
                <span className="icono-herr" key={i} title={titulo(h)}>
                  {CODIGOS[h.tipo]}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
