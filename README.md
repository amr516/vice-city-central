# Vice City Central

Web de fans hecha con React y Vite. Reúne noticias con enlaces a Rockstar, fichas de personajes, vehículos y lugares, rankings comunitarios y relatos originales.

## Iniciar

```bash
npm install
npm run dev
```

Para generar el sitio estático: `npm run build`. Vite deja la salida en `dist/`.

## Fotos de personajes

Guarda imágenes JPG o WEBP en `public/characters/` con estos nombres exactos:

- `lucia.jpg`
- `jason.jpg`
- `cal.jpg`
- `brian.jpg`
- `boobie.jpg`
- `drequan.jpg`
- `real-dimez.jpg`
- `raul.jpg`
- `dwnply.jpg`
- `lori.jpg`

Las cuatro primeras ya tienen archivos en el proyecto. Añade las demás en esa misma carpeta. Si una foto falta o el nombre no coincide, se muestran las iniciales. Para cambiar el nombre o extensión, edita la ficha correspondiente en `src/data.js`.

Usa imágenes propias o que tengas permiso para publicar. La galería oficial de Rockstar está en https://www.rockstargames.com/VI/media/screenshots.

## Contenido

- `src/data.js`: noticias, fuentes, personajes, vehículos, localidades, rankings, encuestas e historias.
- `src/App.jsx`: páginas y navegación.
- `src/styles.css`: estilos y diseño adaptable.
- `public/characters/`: imágenes de personajes.

Los nombres de personajes, regiones y vehículos se enlazan a fuentes oficiales cuando Rockstar los ha publicado. Algunos vehículos y barrios están descritos como elementos vistos, con el nombre no confirmado. Las Mini Stories son relatos inventados e independientes: no usan personajes, trama ni lugares de GTA VI.

## Votos y contador de visitantes

Sin configurar Supabase, los votos y el contador funcionan de forma local en el navegador. Para compartirlos entre visitantes:

1. Crea un proyecto en https://supabase.com y ejecuta `supabase/schema.sql` en SQL Editor.
2. Configura `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` como variables del entorno en tu alojamiento.
3. Activa Realtime en Supabase para el contador de visitantes.

## Publicar en GitHub Pages

1. Sube el proyecto a un repositorio de GitHub.
2. En **Settings > Pages**, selecciona **GitHub Actions** como origen.
3. Haz push a `main`; `.github/workflows/deploy.yml` compila y publica la web.

También puedes publicar `dist/` en Vercel o Netlify.