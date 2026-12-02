# DEVLOG · Vice City Central

Notas del proceso de trabajo para preparar un artículo breve más adelante. Este archivo documenta decisiones y cambios; no es el artículo.

## Base local

- Se adoptó la API nativa de IndexedDB para evitar una dependencia extra en la base principal. La base `vice-city-central` queda en versión 1 y el `onupgradeneeded` deja el punto de entrada para migraciones incrementales.
- Se creó un repositorio asíncrono para que las páginas no accedan directamente a IndexedDB. Cuando el navegador no la permite, se usan mapas en memoria y la interfaz muestra un aviso.
- La migración copia las cuatro claves antiguas de `localStorage`; solo las elimina cuando IndexedDB confirmó que se pudo guardar la copia.
- Votos y contadores se registran en una única transacción para evitar más de un voto local por categoría. Favoritos, notas, preferencias, visitas y puntuaciones tienen stores separados.
- La exportación usa JSON con versión de esquema. La importación valida el esquema y los registros antes de reemplazar los stores.

## Interfaz y navegación

- Se añadieron fichas profundas con hash, nota personal, favorito y navegación entre elementos de la misma categoría.
- Se incorporaron búsqueda global con Ctrl/Cmd+K, cronología, diagrama SVG orientativo, comparador sin estadísticas inventadas, quiz basado en las fichas y colección personal.
- Se eligió «Lo más votado» como apartado extra porque reutiliza los votos locales y no necesita datos nuevos del juego.
- Los apartados añadidos se cargan de forma diferida. Se agregaron estilos de foco, ajustes para móvil, favicon y metadatos Open Graph.

## Despliegue y verificación

- Se agregó `.gitignore` para `dist/` y se retiró la copia de distribución y el ZIP del proyecto.
- El flujo de Pages ejecuta `npm install` para actualizar el lockfile con Vitest y fake-indexeddb antes de compilar.
- Se añadieron pruebas de repositorio para voto único, favoritos, notas, exportación/importación y migración.
- En el entorno de edición no están disponibles los ejecutables `node` ni `npm`, así que no se pudo ejecutar `npm run build` ni `npm test` aquí. Se revisó la sintaxis de los módulos cambiados; la compilación debe confirmarse en un entorno con Node.js.
