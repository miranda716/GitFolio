import { CODIGOS } from '../../lib/herramientas.js'
import github from '../../assets/logos/github.svg?raw'
import gitlab from '../../assets/logos/gitlab.svg?raw'
import cloudflare from '../../assets/logos/cloudflare.svg?raw'
import supabase from '../../assets/logos/supabase.svg?raw'
import claude from '../../assets/logos/claude.svg?raw'

// Los SVG son archivos propios del repo. Las partes que antes eran blancas
// (GitHub, Cloudflare) y Claude usan currentColor, así siguen el color del
// texto en el tema claro y en el oscuro.
const LOGOS = { github, gitlab, cloudflare, supabase, claude }

export default function IconoHerramienta({ tipo }) {
  const svg = LOGOS[tipo]
  // si falta el logo de una herramienta, se muestra su código de letras
  if (!svg) return CODIGOS[tipo]
  return <span className="logo-herr" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
}
