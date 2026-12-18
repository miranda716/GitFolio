import Perfil from './Perfil.jsx'
import './Home.css'

export default function Home() {
  return (
    <div className="home">
      <Perfil />
      <p className="provisional">
        Aquí irán: proyectos, historial de push, tareas y gráficas.
      </p>
    </div>
  )
}
