# Mi Fitness

App web instalable (PWA) para seguir un plan de recomposición corporal: día, gym, comida, compras, progreso y revisión semanal.

- Todos los registros se guardan solo en el teléfono (localStorage e IndexedDB). El código no contiene datos personales.
- El menú y la rutina están en `data.js`. Para el menú del mes nuevo se edita ese archivo y se sube `APP_VERSION` y `CACHE` en `sw.js`.
