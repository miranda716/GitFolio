// Datos de ejemplo. Misma forma que tendrán los datos reales
// (requerimientos.md §12). Las fechas son relativas a "ahora" para
// que los contadores y los tiempos tengan sentido.
const ahora = Date.now()
const H = 3600e3
const D = 24 * H
const hace = (ms) => new Date(ahora - ms).toISOString()

export const PROYECTOS = [
  {
    id: 'gitfolio',
    nombre: 'GitFolio',
    color: 'azul', // color de la tarjeta al pasar el cursor y al estar activa
    etiquetas: ['personal', 'web'],
    lenguajes: ['JS', 'HTML'],
    cuentas: [2],
    herramientas: [
      { tipo: 'github', cuenta: 2 },
      { tipo: 'gitlab', cuenta: 2 },
      { tipo: 'cloudflare', cuenta: 2 },
      { tipo: 'supabase', cuenta: 2 },
      { tipo: 'claude', cuenta: 2 },
    ],
  },
  {
    id: 'portafolio',
    nombre: 'Portafolio',
    color: 'rojo',
    etiquetas: ['personal', 'web'],
    lenguajes: ['HTML', 'CSS', 'JS'],
    cuentas: [1],
    herramientas: [
      { tipo: 'github', cuenta: 1 },
      { tipo: 'cloudflare', cuenta: 1 },
      { tipo: 'claude', cuenta: 1 },
    ],
  },
]

export const PUSHES = [
  {
    id: 'p1',
    proyectoId: 'gitfolio',
    accion: 'push',
    rama: 'test',
    cuenta: 'cmirandagarces33',
    titulo: 'Edit wrangler.jsonc',
    masCommits: 0,
    fecha: hace(2 * H),
    check: 'ok',
  },
  {
    id: 'p2',
    proyectoId: 'gitfolio',
    accion: 'push',
    rama: 'test',
    cuenta: 'miranda716',
    titulo: 'Layout con divisor arrastrable',
    masCommits: 2,
    fecha: hace(6 * H),
    check: 'ok',
  },
  {
    id: 'p3',
    proyectoId: 'gitfolio',
    accion: 'merge',
    rama: 'main',
    cuenta: 'miranda716',
    titulo: 'Primera versión de GitFolio con React y Vite',
    masCommits: 0,
    fecha: hace(1 * D + 1 * H),
    check: 'ok',
  },
  {
    id: 'p4',
    proyectoId: 'portafolio',
    accion: 'push',
    rama: 'test',
    cuenta: 'cmirandagarces33',
    titulo: 'Agrega el buscador',
    masCommits: 0,
    fecha: hace(1 * D + 2 * H),
    check: 'fallo',
  },
  {
    id: 'p5',
    proyectoId: 'gitfolio',
    accion: 'push',
    rama: 'main',
    cuenta: 'miranda716',
    titulo: 'Edit cmirandagarces33',
    masCommits: 0,
    fecha: hace(3 * D),
    check: 'ok',
  },
]

export const TAREAS = [
  { id: 't1', proyectoId: 'gitfolio', texto: 'Mejorar el buscador', estado: 'pendiente', creada: hace(1 * D), actualizada: hace(1 * D) },
  { id: 't2', proyectoId: 'gitfolio', texto: 'Probar el login', estado: 'pendiente', creada: hace(2 * D), actualizada: hace(2 * D) },
  { id: 't3', proyectoId: 'portafolio', texto: 'Revisar iconos', estado: 'pendiente', creada: hace(4 * D), actualizada: hace(4 * D) },
  { id: 't4', proyectoId: 'gitfolio', texto: 'Conectar Supabase', estado: 'pendiente', creada: hace(7 * D), actualizada: hace(7 * D) },
]
