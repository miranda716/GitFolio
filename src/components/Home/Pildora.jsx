// Píldora de color: ramas (main/test) y contadores de días
export default function Pildora({ color, children }) {
  return (
    <span className="pildora" style={{ '--c': color }}>
      {children}
    </span>
  )
}
