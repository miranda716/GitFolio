# Reglas de trabajo

## 1. Cuándo se sube a `main` de GitLab

- **No se sube siempre.** Solo cuando yo diga "sube a GitLab".
- Al terminar un cambio, Claude pregunta si lo sube a GitLab. Yo apruebo, o incluimos otro cambio antes de subir.
- Se pueden juntar varios cambios antes de subir.

## 2. Commits básicos (GitLab `main`, espejo a `test` de GitHub)

- Mensaje corto y simple, en una línea.
- Ejemplo: `Prueba de conexion claude - gitlab a rama main`
- No llevan la estructura larga.

## 3. Commits de versión (de `test` a `main` de GitHub)

- Solo cuando yo lo pida, por ejemplo: "voy a subir a main de GitHub, pásame el commit".
- `main` de GitHub es la **versión sacada**, no es prueba.
- Estructura:

```
## Qué cambia
Una o dos frases con el resumen del cambio.

## Qué incluye
- Normalmente los nombres de los commits básicos de test.

## Privacidad
Si se agregan o no datos personales.

## Cómo se comprobó
Qué se verificó y cómo.
```

## 4. Cómo se comprobó

- Claude escribe solo lo que de verdad se verificó: una prueba visual previa, o lo que yo vi en el dominio de `test` (Cloudflare o GitHub Pages).
- Si no hay verificación, se escribe "sin verificar". Claude no inventa pruebas.
- En "Privacidad", Claude revisa la diferencia en busca de datos personales.

## 5. Autoría

- Los commits quedan a nombre de mi cuenta de GitLab (`miranda716`), porque el conector usa mi token.
- No llevan marca de Claude, salvo que yo lo pida.
