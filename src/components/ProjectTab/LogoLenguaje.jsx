import javascript from '../../assets/logos/javascript.svg?raw'
import html5 from '../../assets/logos/html5.svg?raw'
import css3 from '../../assets/logos/css3.svg?raw'

// Los lenguajes del proyecto se guardan como "JS", "HTML", "CSS"
const LOGOS = {
  JS: { svg: javascript, nombre: 'JavaScript' },
  HTML: { svg: html5, nombre: 'HTML' },
  CSS: { svg: css3, nombre: 'CSS' },
}

export default function LogoLenguaje({ lenguaje }) {
  const logo = LOGOS[lenguaje]
  // si falta el logo de un lenguaje, se muestra su nombre en texto
  if (!logo) return <span className="logo-lenguaje texto">{lenguaje}</span>
  return (
    <span
      className="logo-lenguaje"
      title={logo.nombre}
      role="img"
      aria-label={logo.nombre}
      dangerouslySetInnerHTML={{ __html: logo.svg }}
    />
  )
}
