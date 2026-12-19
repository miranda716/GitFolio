import { FOTOS } from './fotos.js'

// Cuentas: el número identifica la cuenta en los datos; en pantalla se
// muestra el nombre de usuario.
export const CUENTAS = {
  1: 'cmirandagarces33',
  2: 'miranda716',
}

// Foto de cada autor (data URI incrustada, ver fotos.js).
// Si falta una foto se muestra la inicial del usuario.
export const AVATARES = {
  cmirandagarces33: FOTOS.cmirandagarces33,
  miranda716: FOTOS.miranda716,
}
