# Contexto del proyecto: GitFolio

> Contexto ligero. Los requerimientos aún no están levantados; este documento describe las conexiones, la idea general y las reglas de trabajo.

## Qué es GitFolio

Un "estudio de trabajo" personal que centraliza mis proyectos y mi actividad de desarrollo en un solo lugar. Todavía está en fase de idea, y el repositorio actual es solo un **boceto** sobre el cual se trabajará.

## Conexiones y repositorios

- **Repositorio principal (fuente de trabajo):** GitLab
  - Visibilidad: privado
  - Rama por defecto: `main`
- **Espejo en GitHub:** `main` de GitLab está conectado a un espejo en GitHub, sobre una rama llamada **`test`**.
- **Por qué existe el espejo:** el repositorio en GitHub quedaba en modo solo lectura y no se podía editar. Por eso se trabaja en GitLab y GitHub recibe una copia.
- **Consecuencia práctica:** como el espejo apunta a la rama `test` (y no a la rama principal de GitHub), **no hay problema en editar o proteger `main` en GitLab**.
- **Conector de GitHub (pendiente):** aún no está conectado. Cuando se conecte será de **solo lectura**, para comparar `test` contra `main` de GitHub.
- **Dominio de pruebas:** los cambios se ven desde el dominio de `test` de GitHub, normalmente con Cloudflare o GitHub Pages.

## Visión de lo que tendrá GitFolio

1. **Proyectos de varias cuentas:** los de mi cuenta de GitLab, de GitHub y de otras cuentas de GitHub.
2. **Vista visual multicuenta:** un apartado para ver todas las cuentas y sus proyectos juntos.
3. **Tareas pendientes:** poder agregar tareas por hacer, pensadas para retomarlas cuando se acaben los tokens.
4. **Panel de contribuciones:** el de GitLab y el de GitHub.
5. **Historial:** un historial de actividad, al estilo del que se ve en el repositorio.

## Decisiones pendientes

- Frontend: por decidir.
- Backend: por decidir.
- Requerimientos: aún sin levantar.
