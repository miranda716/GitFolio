import Rail from './components/Rail/Rail.jsx'
import Split from './components/Split/Split.jsx'
import Home from './components/Home/Home.jsx'
import PanelDerecho from './components/Tabs/PanelDerecho.jsx'
import StatusBar from './components/StatusBar/StatusBar.jsx'
import { useTheme } from './hooks/useTheme.js'
import { usePestanas } from './hooks/usePestanas.js'
import { analizarId, idArchivo } from './lib/pestanas.js'
import { PROYECTOS, PUSHES, TAREAS } from './data/mock.js'

// Se pueden abrir como pestaña los proyectos y sus archivos .md
const IDS_ABRIBLES = [
  ...PROYECTOS.map((p) => p.id),
  ...PROYECTOS.flatMap((p) => (p.archivosMd ?? []).map((a) => idArchivo(p.id, a.nombre))),
]

export default function App() {
  const { tema, alternarTema } = useTheme()
  const { abiertas, activa, vista, segunda, abrir, activar, cerrar, mover, cambiarVista } =
    usePestanas(IDS_ABRIBLES)

  // La ruta de la barra de estado sigue a la pestaña activa.
  const info = activa ? analizarId(activa) : null
  const ruta = !info
    ? '~'
    : info.tipo === 'archivo'
      ? `~/proyectos/${info.proyectoId}/${info.nombre}`
      : `~/proyectos/${info.proyectoId}`

  return (
    <div className="app">
      <Rail tema={tema} onTema={alternarTema} />
      <Split
        dividida={vista === '1x2'}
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
            onAbrirArchivo={(proyectoId, nombre) => abrir(idArchivo(proyectoId, nombre))}
            pushes={PUSHES}
            tareas={TAREAS}
          />
        )}
      />
      <StatusBar ruta={ruta} />
    </div>
  )
}
