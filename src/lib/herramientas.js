import { CUENTAS } from '../data/cuentas.js'

// Códigos e nombres de las herramientas de un proyecto (tarjeta del panel
// izquierdo y pestaña del panel derecho).
export const CODIGOS = { github: 'GH', gitlab: 'GL', cloudflare: 'CF', supabase: 'SB', claude: 'Cl' }
export const NOMBRES = { github: 'GitHub', gitlab: 'GitLab', cloudflare: 'Cloudflare', supabase: 'Supabase', claude: 'Claude' }

// "GitHub · miranda716"
export function tituloHerramienta(h) {
  return h.cuenta ? `${NOMBRES[h.tipo]} · ${CUENTAS[h.cuenta]}` : NOMBRES[h.tipo]
}
