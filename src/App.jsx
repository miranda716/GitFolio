import Rail from './components/Rail/Rail.jsx'
import Split from './components/Split/Split.jsx'
import PanelDerecho from './components/Tabs/PanelDerecho.jsx'
import StatusBar from './components/StatusBar/StatusBar.jsx'
import { useTheme } from './hooks/useTheme.js'

// Provisional: desde el bloque 4 la ruta seguirá a la pestaña activa.
const RUTA_EJEMPLO = '~/proyectos/gitfolio'

export default function App() {
  const { tema, alternarTema } = useTheme()

  return (
    <div className="app">
      <Rail tema={tema} onTema={alternarTema} />
      <Split
        izquierda={
          <p className="provisional">
            Aquí irán: carita, proyectos, historial de push, tareas y gráficas.
          </p>
        }
        derecha={(controles) => <PanelDerecho {...controles} />}
      />
      <StatusBar ruta={RUTA_EJEMPLO} />
    </div>
  )
}
