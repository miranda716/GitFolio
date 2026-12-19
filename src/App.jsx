import { useState } from 'react'
import Rail from './components/Rail/Rail.jsx'
import Split from './components/Split/Split.jsx'
import Home from './components/Home/Home.jsx'
import PanelDerecho from './components/Tabs/PanelDerecho.jsx'
import StatusBar from './components/StatusBar/StatusBar.jsx'
import { useTheme } from './hooks/useTheme.js'

// Provisional: desde el bloque 4 la ruta seguirá a la pestaña activa.
const RUTA_EJEMPLO = '~/proyectos/gitfolio'

export default function App() {
  const { tema, alternarTema } = useTheme()
  // Proyectos "abiertos" (activos). Provisional: el clic en la tarjeta los
  // alterna; en el bloque 4 abrirá o cerrará la pestaña del panel derecho.
  const [abiertos, setAbiertos] = useState([])

  const alternarProyecto = (id) =>
    setAbiertos((lista) =>
      lista.includes(id) ? lista.filter((x) => x !== id) : [...lista, id]
    )

  return (
    <div className="app">
      <Rail tema={tema} onTema={alternarTema} />
      <Split
        izquierda={<Home abiertos={abiertos} onAlternarProyecto={alternarProyecto} />}
        derecha={(controles) => <PanelDerecho {...controles} />}
      />
      <StatusBar ruta={RUTA_EJEMPLO} />
    </div>
  )
}
