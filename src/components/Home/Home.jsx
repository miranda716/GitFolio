import { useState } from 'react'
import Perfil from './Perfil.jsx'
import Proyectos from './Proyectos.jsx'
import HistorialPush from './HistorialPush.jsx'
import Tareas from './Tareas.jsx'
import Contribuciones from './Contribuciones.jsx'
import { PROYECTOS, PUSHES, TAREAS } from '../../data/mock.js'
import './Home.css'

export default function Home({ abiertos, onAlternarProyecto }) {
  // Provisional: las tareas viven solo en memoria hasta el bloque de tareas.
  const [tareas, setTareas] = useState(TAREAS)

  const alternarTarea = (id) =>
    setTareas((lista) =>
      lista.map((t) =>
        t.id === id
          ? {
              ...t,
              estado: t.estado === 'hecho' ? 'pendiente' : 'hecho',
              actualizada: new Date().toISOString(),
            }
          : t
      )
    )

  return (
    <div className="home">
      <Perfil />
      <Proyectos proyectos={PROYECTOS} abiertos={abiertos} onAlternar={onAlternarProyecto} />
      <HistorialPush pushes={PUSHES} proyectos={PROYECTOS} />
      <Tareas tareas={tareas} proyectos={PROYECTOS} onAlternar={alternarTarea} />
      <Contribuciones />
    </div>
  )
}
