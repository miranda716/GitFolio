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
    lenguajes: ['JS', 'HTML', 'CSS'],
    cuentas: [1, 2],
    intro:
      'Mi estudio de trabajo personal: reúne mis proyectos, mi actividad de desarrollo y mis tareas pendientes en una sola pantalla.',
    // Los links son de ejemplo; los reales los pasa el usuario.
    herramientas: [
      { tipo: 'github', cuenta: 1, url: 'https://github.com/cmirandagarces33' },
      { tipo: 'github', cuenta: 2, url: 'https://github.com/miranda716/GitFolio' },
      { tipo: 'gitlab', cuenta: 2, url: 'https://gitlab.com/cristian716-group/GitFolio' },
      { tipo: 'cloudflare', cuenta: 1, url: 'https://dash.cloudflare.com/' },
      { tipo: 'supabase', cuenta: 2, url: 'https://supabase.com/dashboard' },
      { tipo: 'claude', cuenta: 2, url: 'https://claude.ai/projects' },
    ],
    // Links que abre "Abrir área de trabajo" (editables a mano más adelante)
    enlaces: [
      { nombre: 'Repositorio en GitLab', url: 'https://gitlab.com/cristian716-group/GitFolio' },
      { nombre: 'Repositorio en GitHub', url: 'https://github.com/miranda716/GitFolio' },
      { nombre: 'Cloudflare', url: 'https://dash.cloudflare.com/' },
      { nombre: 'Proyecto de Claude', url: 'https://claude.ai/projects' },
    ],
    // Estado de las ramas en GitHub y del espejo GitLab → test
    ramas: { testAdelante: 3, espejo: 'al dia' },
    // Árbol de carpetas: solo visual y de lectura
    estructura: [
      { nombre: '.github', tipo: 'carpeta', hijos: [{ nombre: 'workflows', tipo: 'carpeta', hijos: [{ nombre: 'sync-to-gitlab.yml', tipo: 'archivo' }] }] },
      { nombre: 'images', tipo: 'carpeta', hijos: [] },
      {
        nombre: 'public',
        tipo: 'carpeta',
        hijos: [
          {
            nombre: 'avatares',
            tipo: 'carpeta',
            hijos: [
              { nombre: 'cmirandagarces33.jpg', tipo: 'archivo' },
              { nombre: 'miranda716.jpg', tipo: 'archivo' },
            ],
          },
        ],
      },
      {
        nombre: 'src',
        tipo: 'carpeta',
        hijos: [
          { nombre: 'components', tipo: 'carpeta', hijos: [] },
          { nombre: 'data', tipo: 'carpeta', hijos: [] },
          { nombre: 'hooks', tipo: 'carpeta', hijos: [] },
          { nombre: 'lib', tipo: 'carpeta', hijos: [] },
          { nombre: 'styles', tipo: 'carpeta', hijos: [] },
          { nombre: 'App.jsx', tipo: 'archivo' },
          { nombre: 'main.jsx', tipo: 'archivo' },
        ],
      },
      { nombre: '.gitlab-ci.yml', tipo: 'archivo' },
      { nombre: 'index.html', tipo: 'archivo' },
      { nombre: 'package.json', tipo: 'archivo' },
      { nombre: 'README.md', tipo: 'archivo' },
      { nombre: 'vite.config.js', tipo: 'archivo' },
      { nombre: 'wrangler.jsonc', tipo: 'archivo' },
    ],
    archivosMd: [{ nombre: 'contexto_gitfolio.md' }, { nombre: 'reglas_de_trabajo.md' }],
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

// Cada tarea tiene título (se ve en el panel izquierdo) y descripción
// (se verá en la pestaña del proyecto).
export const TAREAS = [
  {
    id: 't6',
    proyectoId: 'portafolio',
    titulo: 'Optimizar las imágenes',
    descripcion: 'Reducir el peso de las fotos del portafolio para que la página cargue más rápido.',
    estado: 'pendiente',
    creada: hace(1 * H),
    actualizada: hace(1 * H),
  },
  {
    id: 't1',
    proyectoId: 'gitfolio',
    titulo: 'Mejorar el buscador',
    descripcion: 'Que Ctrl+K encuentre también tareas y títulos de commit, no solo proyectos.',
    estado: 'pendiente',
    creada: hace(3 * H),
    actualizada: hace(3 * H),
  },
  {
    id: 't5',
    proyectoId: 'gitfolio',
    titulo: 'Revisar los avisos de seguridad',
    descripcion: 'Mirar los avisos de npm audit antes de publicar la siguiente versión.',
    estado: 'pendiente',
    creada: hace(6 * H),
    actualizada: hace(6 * H),
  },
  {
    id: 't2',
    proyectoId: 'gitfolio',
    titulo: 'Probar el login',
    descripcion: 'Revisar el flujo de entrada con Supabase antes de conectar el historial real.',
    estado: 'pendiente',
    creada: hace(2 * D),
    actualizada: hace(2 * D),
  },
  {
    id: 't3',
    proyectoId: 'portafolio',
    titulo: 'Revisar iconos',
    descripcion: 'Unificar el tamaño de los iconos de herramientas en todas las tarjetas.',
    estado: 'pendiente',
    creada: hace(4 * D),
    actualizada: hace(4 * D),
  },
  {
    id: 't7',
    proyectoId: 'portafolio',
    titulo: 'Escribir la sección Sobre mí',
    descripcion: 'Redactar un texto corto con mi perfil, mi experiencia y mis herramientas.',
    estado: 'pendiente',
    creada: hace(5 * D),
    actualizada: hace(3 * D),
  },
  {
    id: 't4',
    proyectoId: 'gitfolio',
    titulo: 'Conectar Supabase',
    descripcion: 'Crear el proyecto, definir las tablas y mantenerlo activo con una consulta periódica.',
    estado: 'pendiente',
    creada: hace(7 * D),
    actualizada: hace(7 * D),
  },
  {
    id: 't8',
    proyectoId: 'gitfolio',
    titulo: 'Configurar el espejo GitLab y GitHub',
    descripcion: 'Dejar sincronizadas las ramas main y test entre las dos plataformas.',
    estado: 'hecho',
    creada: hace(9 * D),
    actualizada: hace(8 * D),
  },
]
