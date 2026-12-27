// Lector de Markdown mínimo, sin dependencias. Solo lo que usan los archivos de
// "reglas y contexto": títulos, párrafos, listas (con niveles), citas, código,
// línea, negrita, cursiva, código en línea y enlaces. Devuelve elementos de
// React (nunca HTML en crudo), así que un texto raro no puede meter código.

const ENLACE_SEGURO = /^https?:\/\//i

function enLinea(texto, clave = 'i') {
  const partes = []
  const re = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*\s][^*]*\*)|(\[[^\]]+\]\([^)\s]+\))/g
  let ultimo = 0
  let m
  let n = 0
  while ((m = re.exec(texto))) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index))
    const t = m[0]
    const k = `${clave}-${n++}`
    if (m[1]) {
      partes.push(<code key={k}>{t.slice(1, -1)}</code>)
    } else if (m[2]) {
      partes.push(<strong key={k}>{enLinea(t.slice(2, -2), k)}</strong>)
    } else if (m[3]) {
      partes.push(<em key={k}>{enLinea(t.slice(1, -1), k)}</em>)
    } else {
      const cierre = t.indexOf('](')
      const rotulo = t.slice(1, cierre)
      const url = t.slice(cierre + 2, -1)
      partes.push(
        ENLACE_SEGURO.test(url) ? (
          <a key={k} href={url} target="_blank" rel="noopener noreferrer">
            {rotulo}
          </a>
        ) : (
          rotulo
        ),
      )
    }
    ultimo = m.index + t.length
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo))
  return partes
}

const LINEA_LISTA = /^(\s*)([-*]|\d+\.)\s+(.*)$/

// Arma la lista con sus sublistas según la sangría de cada línea
function armarLista(lineas) {
  let raiz = null
  const pila = []
  for (const linea of lineas) {
    const m = linea.match(LINEA_LISTA)
    const sangria = m[1].length
    const ordenada = /\d/.test(m[2])
    while (pila.length > 0 && pila.at(-1).sangria > sangria) pila.pop()
    if (pila.length === 0 || pila.at(-1).sangria < sangria) {
      const lista = { ordenada, items: [] }
      if (pila.length === 0) {
        if (!raiz) raiz = lista
        pila.push({ sangria, lista: raiz })
      } else {
        pila.at(-1).lista.items.at(-1)?.hijos.push(lista)
        pila.push({ sangria, lista })
      }
    }
    pila.at(-1).lista.items.push({ texto: m[3], hijos: [] })
  }
  return raiz
}

function verLista(lista, clave) {
  const Etiqueta = lista.ordenada ? 'ol' : 'ul'
  return (
    <Etiqueta key={clave}>
      {lista.items.map((item, i) => (
        <li key={i}>
          {enLinea(item.texto, `${clave}-${i}`)}
          {item.hijos.map((h, j) => verLista(h, `${clave}-${i}-${j}`))}
        </li>
      ))}
    </Etiqueta>
  )
}

const empiezaBloque = (l) =>
  /^```/.test(l) || /^#{1,3}\s/.test(l) || /^>/.test(l) || /^---+\s*$/.test(l) || LINEA_LISTA.test(l)

export function renderMarkdown(texto) {
  const lineas = texto.replace(/\r\n/g, '\n').split('\n')
  const bloques = []
  let i = 0
  while (i < lineas.length) {
    const l = lineas[i]
    if (l.trim() === '') {
      i++
    } else if (/^```/.test(l)) {
      const codigo = []
      i++
      while (i < lineas.length && !/^```/.test(lineas[i])) codigo.push(lineas[i++])
      i++
      bloques.push(
        <pre key={bloques.length}>
          <code>{codigo.join('\n')}</code>
        </pre>,
      )
    } else if (/^#{1,3}\s/.test(l)) {
      const nivel = l.match(/^#+/)[0].length
      const Titulo = `h${nivel}`
      bloques.push(<Titulo key={bloques.length}>{enLinea(l.replace(/^#+\s+/, ''))}</Titulo>)
      i++
    } else if (/^>/.test(l)) {
      const cita = []
      while (i < lineas.length && /^>/.test(lineas[i])) cita.push(lineas[i++].replace(/^>\s?/, ''))
      bloques.push(<blockquote key={bloques.length}>{enLinea(cita.join(' '))}</blockquote>)
    } else if (/^---+\s*$/.test(l)) {
      bloques.push(<hr key={bloques.length} />)
      i++
    } else if (LINEA_LISTA.test(l)) {
      const items = []
      while (i < lineas.length && LINEA_LISTA.test(lineas[i])) items.push(lineas[i++])
      bloques.push(verLista(armarLista(items), `l${bloques.length}`))
    } else {
      const parrafo = []
      while (i < lineas.length && lineas[i].trim() !== '' && !empiezaBloque(lineas[i])) parrafo.push(lineas[i++])
      bloques.push(<p key={bloques.length}>{enLinea(parrafo.join(' '))}</p>)
    }
  }
  return bloques
}
