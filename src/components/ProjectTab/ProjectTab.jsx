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
function Nodo({ nodo }) {
  if (nodo.tipo === 'archivo') {
    return <li className="nodo archivo">{nodo.nombre}</li>
  }
  // Carpeta vacía en los datos de ejemplo: se muestra sin desplegar
  if (nodo.hijos.length === 0) {
    return <li className="nodo carpeta vacia">{nodo.nombre}/</li>
  }
  return (
    <li className="nodo">
      <details>
        <summary className="carpeta">{nodo.nombre}/</summary>
        <ul className="arbol">
          {nodo.hijos.map((h) => (
            <Nodo nodo={h} key={h.nombre} />
          ))}
        </ul>
      </details>
    </li>
  )
}

function Estructura({ estructura }) {
  return (
    <section className="seccion">
      <h2 className="titulo-seccion">estructura</h2>
      <ul className="arbol raiz">
        {estructura.map((n) => (
          <Nodo nodo={n} key={n.nombre} />
        ))}
      </ul>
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
      {p.estructura && <Estructura estructura={p.estructura} />}
      {p.archivosMd && <ReglasContexto archivos={p.archivosMd} />}
    </article>
  )
}
