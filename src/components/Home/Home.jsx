import Perfil from './Perfil.jsx'
import Proyectos from './Proyectos.jsx'
import HistorialPush from './HistorialPush.jsx'
import Tareas from './Tareas.jsx'
import Contribuciones from './Contribuciones.jsx'
import { PROYECTOS, PUSHES, TAREAS } from '../../data/mock.js'
import './Home.css'

export default function Home({ abiertos, onAbrirProyecto }) {
  return (
    <div className="home">
      <Perfil />
      <Proyectos
        proyectos={PROYECTOS}
        pushes={PUSHES}
        tareas={TAREAS}
        abiertos={abiertos}
        onAbrir={onAbrirProyecto}
      />
      <HistorialPush pushes={PUSHES} proyectos={PROYECTOS} />
      <Tareas tareas={TAREAS} proyectos={PROYECTOS} />
      <Contribuciones />
    </div>
  )
}
