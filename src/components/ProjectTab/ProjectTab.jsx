import { useState } from 'react'
import Pildora from '../Home/Pildora.jsx'
import Actividad from './Actividad.jsx'
import LogoLenguaje from './LogoLenguaje.jsx'
import TareasProyecto from './TareasProyecto.jsx'
import IconoHerramienta from '../Home/IconoHerramienta.jsx'
import { NOMBRES, tituloHerramienta } from '../../lib/herramientas.js'
import { CUENTAS } from '../../data/cuentas.js'
import './ProjectTab.css'

// ---------- herramientas ----------
function Herramientas({ proyecto }) {
  const variasCuentas = proyecto.cuentas.length > 1
  return (
    <section className="seccion">
      <div className="lista-push herr-panel">
        <h2 className="titulo-borde">herramientas</h2>
        <div className="herramientas-fila">
          <div className="herramientas-iconos">
            {proyecto.herramientas.map((h, i) => {
              // Con las dos cuentas, los iconos de GitHub llevan su número (1 / 2)
              const numero = variasCuentas && h.tipo === 'github' ? h.cuenta : null
              const contenido = (
                <>
                  <span className="herr-logo">
                    <IconoHerramienta tipo={h.tipo} />
                    {numero && <sup>{numero}</sup>}
                  </span>
                  <span className="herr-nombre">{NOMBRES[h.tipo]}</span>
                </>
              )
              return h.url ? (
                <a
                  className="icono-herr enlace-herr"
                  key={i}
                  href={h.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tituloHerramienta(h)} (abre en una pestaña nueva)`}
                >
                  {contenido}
                </a>
              ) : (
                <span className="icono-herr" key={i}>
                  {contenido}
                </span>
              )
            })}
          </div>
          <div className="herramientas-lado">
            <span className="herramientas-lenguajes">
              {proyecto.lenguajes.map((l) => (
                <LogoLenguaje lenguaje={l} key={l} />
              ))}
            </span>
            {/* Sin acción por ahora: se activa en un bloque posterior */}
            <button type="button" className="enlace" disabled title="Llega en un bloque posterior">
              editar enlaces
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- abrir área de trabajo ----------
function AbrirArea({ enlaces }) {
  const [bloqueados, setBloqueados] = useState([])

  function abrir() {
    const sinAbrir = []
    for (const e of enlaces) {
      const ventana = window.open(e.url, '_blank')
      if (ventana) ventana.opener = null
      else sinAbrir.push(e)
    }
    // Si el navegador bloquea las ventanas emergentes, se ofrece la lista
    setBloqueados(sinAbrir)
  }

  return (
    <div className="area">
      <button
        type="button"
        className="boton-area"
        onClick={abrir}
        disabled={enlaces.length === 0}
        title="Abre los links de este proyecto en pestañas nuevas"
      >
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="12" height="10" rx="2" />
          <path d="M2 6.5h12M4.5 4.75h.01M6.5 4.75h.01" />
        </svg>
        <span>Abrir área de trabajo</span>
      </button>
      {bloqueados.length > 0 && (
        <div className="area-bloqueados" role="status">
          <p>El navegador bloqueó las ventanas emergentes. Ábrelos uno por uno:</p>
          <ul>
            {bloqueados.map((e) => (
              <li key={e.url}>
                <a href={e.url} target="_blank" rel="noopener noreferrer">
                  {e.nombre} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

// ---------- test contra main ----------
function EstadoRamas({ ramas }) {
  const n = ramas.testAdelante
  const alDia = ramas.espejo === 'al dia'
  const puntos = Math.min(n, 5)
  return (
    <section className="seccion">
      <div className="lista-push ramas-panel">
        <h2 className="titulo-borde">ramas</h2>
        <div className="ramas-linea" role="img" aria-label={`test va ${n} commits adelante de main`}>
          <div className="rama-carril">
            <span className="rama-nombre main">main</span>
            <span className="rama-pista">
              <i className="rama-punto main" />
            </span>
          </div>
          <div className="rama-carril">
            <span className="rama-nombre test">test</span>
            <span className="rama-pista">
              <i className="rama-punto main" />
              {Array.from({ length: puntos }, (_, i) => (
                <i className={`rama-punto test${i === 0 ? ' primero' : ''}`} key={i} />
              ))}
              <span className="rama-adelante">
                <Pildora color="var(--test)">test</Pildora>
                <span>{n === 0 ? '=' : `↑${n}`}</span>
                <Pildora color="var(--main)">main</Pildora>
              </span>
            </span>
          </div>
        </div>
        <div className="espejo-fila">
          <span className="espejo-nombre">
            <IconoHerramienta tipo="gitlab" />
            Espejo de GitLab
          </span>
          <span className={`espejo ${alDia ? 'ok' : 'fallo'}`}>
            <i className="espejo-punto" aria-hidden="true" />
            {alDia ? 'al día' : 'atrasado'}
          </span>
        </div>
      </div>
    </section>
  )
}

// ---------- estructura (solo visual y de lectura) ----------
function IconoCarpeta() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6l1.4 1.5h5A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z" />
    </svg>
  )
}

// El icono del archivo cambia según su tipo
function IconoArchivo({ nombre }) {
  const ext = nombre.includes('.') ? nombre.split('.').pop().toLowerCase() : ''
  const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  let dibujo = <path d="M5.5 6.5 3.5 8l2 1.5M10.5 6.5l2 1.5-2 1.5M8.8 5.5l-1.6 5" />
  if (ext === 'json' || ext === 'jsonc') dibujo = <path d="M6 3.5c-1.2 0-1.5.7-1.5 1.5v1c0 .8-.5 1.5-1.5 2 1 .5 1.5 1.200 1.5 2v1c0 .8.3 1.500 1.500 1.500M10 3.5c1.200 0 1.500.7 1.500 1.500v1c0 .8.5 1.500 1.500 2-1 .5-1.500 1.200-1.500 2v1c0 .8-.3 1.500-1.500 1.500" />
  if (ext === 'md') dibujo = <path d="M3 11V5l2.500 3L8 5v6M10.500 8.500 12.500 11l2-2.500M12.500 5v6" />
  if (['jpg', 'jpeg', 'png', 'svg', 'webp'].includes(ext))
    dibujo = (
      <>
        <rect x="2.500" y="3" width="11" height="10" rx="2" />
        <path d="m3 11 3-3 2.500 2.500L10.500 9 13 11.500M10.500 6h.01" />
      </>
    )
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" {...trazo}>
      {dibujo}
    </svg>
  )
}

// Explorador por niveles: se entra a una carpeta y arriba queda el camino.
function Estructura({ estructura, raiz }) {
  const [ruta, setRuta] = useState([])

  // Carpeta actual: se baja por la ruta desde la raíz
  let nivel = estructura
  for (const nombre of ruta) {
    nivel = nivel.find((n) => n.tipo === 'carpeta' && n.nombre === nombre)?.hijos ?? []
  }
  const carpetas = nivel.filter((n) => n.tipo === 'carpeta')
  const archivos = nivel.filter((n) => n.tipo === 'archivo')

  return (
    <section className="seccion">
      <div className="lista-push estructura-panel">
        <h2 className="titulo-borde">estructura</h2>
        <nav className="migas" aria-label="Camino de la carpeta">
          <button type="button" className="miga" onClick={() => setRuta([])} disabled={ruta.length === 0}>
            {raiz}
          </button>
          {ruta.map((nombre, i) => (
            <span className="miga-par" key={`${i}-${nombre}`}>
              <span aria-hidden="true">›</span>
              <button
                type="button"
                className="miga"
                onClick={() => setRuta(ruta.slice(0, i + 1))}
                disabled={i === ruta.length - 1}
              >
                {nombre}
              </button>
            </span>
          ))}
          {ruta.length > 0 && (
            <button type="button" className="subir" onClick={() => setRuta(ruta.slice(0, -1))}>
              ↑ subir
            </button>
          )}
        </nav>
        <ul className="explorador" key={ruta.join('/')}>
          {carpetas.map((c) => (
            <li key={c.nombre}>
              <button type="button" className="fila-exp carpeta" onClick={() => setRuta([...ruta, c.nombre])}>
                <IconoCarpeta />
                <span className="exp-nombre">{c.nombre}</span>
                <span className="exp-flecha" aria-hidden="true">
                  ›
                </span>
              </button>
            </li>
          ))}
          {archivos.map((a) => (
            <li className="fila-exp archivo" key={a.nombre}>
              <IconoArchivo nombre={a.nombre} />
              <span className="exp-nombre">{a.nombre}</span>
            </li>
          ))}
          {nivel.length === 0 && <li className="exp-vacia">Carpeta vacía en los datos de ejemplo.</li>}
        </ul>
      </div>
    </section>
  )
}

// ---------- reglas y contexto ----------
function ReglasContexto({ archivos }) {
  return (
    <section className="seccion">
      <div className="titulo-fila">
        <h2 className="titulo-seccion">reglas y contexto</h2>
        {/* Sin acción por ahora */}
        <button type="button" className="enlace" disabled title="Llega en un bloque posterior">
          + agregar .md
        </button>
      </div>
      <ul className="lista-md">
        {archivos.map((a) => (
          <li className="fila-md" key={a.nombre}>
            <span className="md-nombre">
              <span aria-hidden="true">▫</span> {a.nombre}
            </span>
            <button type="button" className="enlace" disabled title="Llega en un bloque posterior">
              ver
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ---------- pestaña de proyecto ----------
export default function ProjectTab({ proyecto: p, proyectos, pushes, tareas }) {
  return (
    <article className="proyecto-tab">
      <header className="proyecto-cabecera">
        <div className="proyecto-texto">
          <div className="proyecto-titulo-fila">
            <h1 className="proyecto-titulo">{p.nombre}</h1>
            {[...p.cuentas].reverse().map((c) => (
              <Pildora key={c} color="var(--muted)">
                {CUENTAS[c]}
              </Pildora>
            ))}
          </div>
          {p.intro ? (
            <p className="proyecto-intro">{p.intro}</p>
          ) : (
            <p className="proyecto-intro pendiente">Datos de ejemplo de este proyecto: pendientes.</p>
          )}
        </div>
        <AbrirArea enlaces={p.enlaces ?? []} />
      </header>

      <Herramientas proyecto={p} />
      {p.ramas && <EstadoRamas ramas={p.ramas} />}
      <TareasProyecto tareas={tareas} />
      {pushes.length > 0 && <Actividad pushes={pushes} />}
      {p.estructura && <Estructura estructura={p.estructura} raiz={p.id} />}
      {p.archivosMd && <ReglasContexto archivos={p.archivosMd} />}
    </article>
  )
}
