import { useState } from 'react'
import Pildora from '../Home/Pildora.jsx'
import HistorialPush from '../Home/HistorialPush.jsx'
import { CODIGOS, tituloHerramienta } from '../../lib/herramientas.js'
import { colorContador, diasSinActualizar, etiquetaDias } from '../../lib/tiempo.js'
import './ProjectTab.css'

function etiquetaCuentas(cuentas) {
  return cuentas.length > 1 ? `cuentas ${cuentas.join(' y ')}` : `cuenta ${cuentas[0]}`
}

// ---------- herramientas ----------
function Herramientas({ proyecto }) {
  const variasCuentas = proyecto.cuentas.length > 1
  return (
    <section className="seccion">
      <div className="titulo-fila">
        <h2 className="titulo-seccion">herramientas</h2>
        {/* Sin acción por ahora: se activa en un bloque posterior */}
        <button type="button" className="enlace" disabled title="Llega en un bloque posterior">
          editar enlaces
        </button>
      </div>
      <div className="herramientas-fila">
        <div className="herramientas-iconos">
          {proyecto.herramientas.map((h, i) => {
            // Con las dos cuentas, los iconos de GitHub llevan su número (1 / 2)
            const numero = variasCuentas && h.tipo === 'github' ? h.cuenta : null
            const contenido = (
              <>
                {CODIGOS[h.tipo]}
                {numero && <sup>{numero}</sup>}
              </>
            )
            return h.url ? (
              <a
                className="icono-herr enlace-herr"
                key={i}
                href={h.url}
                target="_blank"
                rel="noopener noreferrer"
                title={tituloHerramienta(h)}
                aria-label={`${tituloHerramienta(h)} (abre en una pestaña nueva)`}
              >
                {contenido}
              </a>
            ) : (
              <span className="icono-herr" key={i} title={tituloHerramienta(h)}>
                {contenido}
              </span>
            )
          })}
        </div>
        <span className="herramientas-lenguajes">{proyecto.lenguajes.join(' · ')}</span>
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
      <button type="button" className="boton-area" onClick={abrir} disabled={enlaces.length === 0}>
        Abrir área de trabajo ↗
      </button>
      <p className="area-nota">Abre los links de este proyecto en pestañas nuevas</p>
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
  return (
    <section className="seccion">
      <div className="estado-ramas">
        <p className="estado-ramas-linea">
          <Pildora color="var(--test)">test</Pildora>{' '}
          {n === 0 ? 'está al día con' : `va ${n} ${n === 1 ? 'commit' : 'commits'} adelante de`}{' '}
          <Pildora color="var(--main)">main</Pildora>
        </p>
        <p className="estado-ramas-linea">
          Espejo GitLab → <span className="rama-texto">test</span>:{' '}
          <span className={alDia ? 'check ok' : 'check fallo'}>
            {alDia ? 'al día ✓' : 'atrasado ✗'}
          </span>
        </p>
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

// ---------- tareas del proyecto ----------
// Solo las pendientes, de la más nueva a la más vieja. De solo lectura:
// crear y marcar tareas llega en el bloque de tareas.
function TareasProyecto({ tareas }) {
  const pendientes = tareas
    .filter((t) => t.estado === 'pendiente')
    .sort((a, b) => new Date(b.creada) - new Date(a.creada))
  return (
    <section className="seccion">
      <div className="titulo-fila">
        <h2 className="titulo-seccion">tareas</h2>
        <button type="button" className="enlace" disabled title="Llega en un bloque posterior">
          + nueva
        </button>
      </div>
      {pendientes.length === 0 ? (
        <p className="ptarea-vacia">No hay tareas pendientes.</p>
      ) : (
        <ul className="ptarea-lista">
          {pendientes.map((t) => (
            <li className="ptarea" key={t.id}>
              <span className="ptarea-texto">{t.titulo}</span>
              <Pildora color={colorContador(diasSinActualizar(t.actualizada))}>
                {etiquetaDias(diasSinActualizar(t.actualizada))}
              </Pildora>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

// ---------- pestaña de proyecto ----------
export default function ProjectTab({ proyecto: p, proyectos, pushes, tareas }) {
  return (
    <article className="proyecto-tab">
      <header className="proyecto-cabecera">
        <p className="proyecto-ruta">~/proyectos/{p.id}</p>
        <div className="proyecto-titulo-fila">
          <h1 className="proyecto-titulo">{p.nombre}</h1>
          <Pildora color="var(--muted)">{etiquetaCuentas(p.cuentas)}</Pildora>
        </div>
        {p.intro ? (
          <p className="proyecto-intro">{p.intro}</p>
        ) : (
          <p className="proyecto-intro pendiente">Datos de ejemplo de este proyecto: pendientes.</p>
        )}
        <AbrirArea enlaces={p.enlaces ?? []} />
      </header>

      <Herramientas proyecto={p} />
      {p.ramas && <EstadoRamas ramas={p.ramas} />}
      <TareasProyecto tareas={tareas} />
      {pushes.length > 0 && <HistorialPush pushes={pushes} proyectos={proyectos} sinProyecto />}
      {p.estructura && <Estructura estructura={p.estructura} />}
      {p.archivosMd && <ReglasContexto archivos={p.archivosMd} />}
    </article>
  )
}
