# Vice City Central

Web fan de GTA VI creada con React 18 y Vite. La interfaz está en español y usa rutas hash, por lo que las páginas compartidas funcionan en GitHub Pages.

## Instalación y desarrollo

Requiere Node.js 20 o posterior.

```bash
npm install
npm run dev
npm test
npm run build
```

## Arquitectura

- `src/App.jsx`: navegación y páginas principales.
- `src/ExtraPages.jsx`: fichas, buscador, cronología, esquema de Leonida, comparador, quiz y colección.
- `src/data.js`: contenido editorial, noticias, personajes, vehículos, localidades, encuestas y ficción original.
- `src/db/db.js`: base `vice-city-central`, versión 1 y punto de migración incremental.
- `src/db/repository.js`: acceso asíncrono, migración, exportación e importación; los componentes no abren IndexedDB directamente.
- `src/db/hooks.js`: hooks para votos, favoritos, notas, preferencias, quizzes y visitas.
- `src/styles.css`: tema oscuro, neón, adaptación móvil y foco de teclado.

IndexedDB es el almacenamiento principal. Si el navegador no permite abrirlo, la app conserva la sesión en memoria y muestra un aviso. Sin `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`, los votos y las visitas son locales. Con ambas variables, Supabase puede ofrecer presencia compartida.

## Esquema local

La base versión 1 contiene:

| Store | Clave | Uso |
|---|---|---|
| `votes` | `kind:scope` | Voto por ranking o encuesta, opción y fecha |
| `counts` | clave de ranking/encuesta | Contadores locales |
| `favorites` | `id` | Elementos guardados |
| `notes` | `id` | Notas personales por ficha |
| `quizResults` | autoincremental | Puntuaciones y fecha |
| `settings` | `key` | Preferencias |
| `meta` | `key` | Identificador local y visitas |

Al iniciar, se copian `vcc-voter-id`, `vcc-my-votes`, `vcc-local-counts` y `vcc-saved` una sola vez. Tras copiarse se eliminan las claves antiguas.

## Datos personales

En **Mi colección** se puede descargar una copia JSON, importar un JSON validado y borrar los datos locales con confirmación. La colección, los votos y las notas pertenecen a este navegador y no se comparten automáticamente. Guarda una exportación antes de borrar los datos del navegador.

## Añadir contenido

Edita `src/data.js`. Usa identificadores estables y conserva la fuente asociada. Marca como no confirmado cualquier nombre o elemento que no conste en el material de Rockstar; escribe «Por confirmar» cuando falte un dato. Las Mini Stories deben seguir siendo ficción original, sin personajes ni lugares del juego. Para fotografías usa solo imágenes publicables con permiso; si falta una, se conserva el fallback visual.

## Despliegue

GitHub Pages se publica mediante `.github/workflows/deploy.yml`. Vite usa `BASE_PATH` en el despliegue; los recursos locales deben construirse con `import.meta.env.BASE_URL`. No se versiona `dist/`.

## Decisiones para documentar el proceso

Se eligió la API nativa de IndexedDB para no añadir otra dependencia al almacenamiento central. La base está detrás de un repositorio para que la interfaz no dependa de la API. El fallback en memoria permite continuar durante la sesión si el navegador bloquea IndexedDB. Se añadió «Lo más votado» porque aprovecha el conteo local que ya existe y ofrece una vista útil sin incorporar información del juego.

Las fuentes oficiales enlazadas por el proyecto son [Rockstar Games VI](https://www.rockstargames.com/VI) y [Rockstar Newswire](https://www.rockstargames.com/newswire). Las Mini Stories son relatos inventados e independientes.
