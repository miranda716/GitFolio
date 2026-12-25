import Rail from './components/Rail/Rail.jsx'
import Split from './components/Split/Split.jsx'
import Home from './components/Home/Home.jsx'
import PanelDerecho from './components/Tabs/PanelDerecho.jsx'
import StatusBar from './components/StatusBar/StatusBar.jsx'
import { useTheme } from './hooks/useTheme.js'
import { usePestanas } from './hooks/usePestanas.js'
import { PROYECTOS, PUSHES, TAREAS } from './data/mock.js'

const IDS_PROYECTOS = PROYECTOS.map((p) => p.id)

export default function App() {
  const { tema, alternarTema } = useTheme()
  const { abiertas, activa, vista, segunda, abrir, activar, cerrar, mover, cambiarVista } =
    usePestanas(IDS_PROYECTOS)

  // La ruta de la barra de estado sigue a la pestaña activa.
  const ruta = activa ? `~/proyectos/${activa}` : '~'

  return (
    <div className="app">
      <Rail tema={tema} onTema={alternarTema} />
      <Split
        izquierda={
          <Home abiertos={abiertas} onAbrirProyecto={abrir} />
        }
        derecha={(controles) => (
          <PanelDerecho
            {...controles}
            proyectos={PROYECTOS}
            abiertas={abiertas}
            activa={activa}
            vista={vista}
            segunda={segunda}
            onVista={cambiarVista}
            onActivar={activar}
            onCerrar={cerrar}
            onMover={mover}
            pushes={PUSHES}
            tareas={TAREAS}
          />
        )}
      />
      <StatusBar ruta={ruta} />
    </div>
  )
}
