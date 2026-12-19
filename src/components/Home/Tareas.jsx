import Pildora from './Pildora.jsx'
import { colorContador, diasSinActualizar, etiquetaDias } from '../../lib/tiempo.js'

export default function Tareas({ tareas, proyectos, onAlternar }) {
  const proyecto = (id) => proyectos.find((p) => p.id === id)
  // de la más nueva a la más vieja
  const ordenadas = [...tareas].sort((a, b) => new Date(b.creada) - new Date(a.creada))

  return (
    <section className="seccion">
      <div className="titulo-fila">
        <h2 className="titulo-seccion">tareas</h2>
        <button type="button" className="enlace" disabled title="Llega en un bloque posterior">
          + nueva
        </button>
      </div>
      <ul className="lista-tareas">
        {ordenadas.map((t) => {
          const hecha = t.estado === 'hecho'
          const dias = diasSinActualizar(t.actualizada)
          return (
            <li className={'tarea' + (hecha ? ' hecha' : '')} key={t.id}>
              <label className="tarea-izq">
                <input
                  type="checkbox"
                  className="casilla"
                  checked={hecha}
                  onChange={() => onAlternar(t.id)}
                />
                <span className="tarea-texto">{t.texto}</span>
                <span className={'tarea-proyecto nombre-proyecto ' + proyecto(t.proyectoId)?.color}>
                  {proyecto(t.proyectoId)?.nombre}
                </span>
              </label>
              {!hecha && <Pildora color={colorContador(dias)}>{etiquetaDias(dias)}</Pildora>}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
