import contextoGitfolio from './documentos/gitfolio/contexto_gitfolio.md?raw'
import reglasGitfolio from './documentos/gitfolio/reglas_de_trabajo.md?raw'

// Texto de los archivos .md de "reglas y contexto" (datos de ejemplo, tomados
// del contexto del proyecto). La clave es "proyecto/nombre del archivo".
// En la fase 3 se leerán del repositorio.
export const DOCUMENTOS = {
  'gitfolio/contexto_gitfolio.md': contextoGitfolio,
  'gitfolio/reglas_de_trabajo.md': reglasGitfolio,
}
