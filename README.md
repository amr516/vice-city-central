# Vice City Central

Web fan de GTA VI hecha con React 18 y Vite. Reúne noticias con fuentes, fichas, rankings, encuestas, localidades y relatos originales.

## Instalar y ejecutar

Necesitas Node.js 20 o posterior.

```bash
npm install
npm run dev
npm test
npm run build
```

## Cómo se organiza

- `src/App.jsx`: navegación y páginas principales con rutas hash.
- `src/ExtraPages.jsx`: buscador, fichas, cronología, diagrama de Leonida, comparador, quiz y colección personal.
- `src/data.js`: noticias, personajes, vehículos, localidades, relatos y encuestas.
- `src/db/db.js`: apertura y versión del esquema IndexedDB.
- `src/db/repository.js`: lectura y escritura asíncrona, migración, exportación e importación.
- `src/db/hooks.js`: hooks para consultar las colecciones y las visitas.
- `src/styles.css`: tema oscuro, detalles neón y adaptación responsive.

## Backend local del navegador

IndexedDB es el backend principal. Cada navegador conserva su propia base `vice-city-central`; los datos no se comparten entre personas. La base está detrás de un repositorio para que los componentes React no llamen a IndexedDB directamente. Si IndexedDB no está disponible, los datos se mantienen en memoria durante esa sesión y aparece un aviso discreto.

| Store | Clave | Qué guarda |
|---|---|---|
| `votes` | `kind:scope` | Voto, opción y fecha; un voto local por categoría |
| `counts` | clave de ranking/encuesta | Contadores locales |
| `favorites` | `id` | Favoritos, tipo y fecha |
| `notes` | `id` | Notas personales por ficha |
| `quizResults` | autoincremental | Puntuaciones y fechas |
| `settings` | `key` | Preferencias |
| `meta` | `key` | Identificador anónimo, primera visita y visitas |

En la primera carga se migran las claves anteriores `vcc-voter-id`, `vcc-my-votes`, `vcc-local-counts` y `vcc-saved`. Se eliminan del almacenamiento antiguo solo después de confirmar la copia en IndexedDB.

En **Mi colección**, exporta los datos a un JSON, importa un archivo con versión y registros validados, o borra la base local tras confirmar. Haz una exportación antes de limpiar los datos del navegador.

## Supabase opcional

Sin `VITE_SUPABASE_URL` ni `VITE_SUPABASE_ANON_KEY`, los votos y el contador de visitas son locales. Si se configuran ambas variables y se prepara `supabase/schema.sql`, Supabase puede compartir votos y mostrar la presencia en tiempo real.

## Editar el contenido

Añade contenido en `src/data.js` con identificadores estables y conserva las fuentes enlazadas. No completes datos del juego por deducción incierta; usa «Por confirmar» en elementos no confirmados. Las Mini Stories son ficción original independiente de GTA VI. Usa imágenes publicables con permiso; las fichas mantienen un fallback de iniciales si una foto no carga.

## GitHub Pages

En **Settings > Pages**, selecciona GitHub Actions. El workflow instala dependencias, compila y publica `dist/`. Vite respeta `BASE_PATH` y la navegación usa hashes para que los enlaces profundos funcionen en GitHub Pages. No se debe subir `dist/` como fuente.
