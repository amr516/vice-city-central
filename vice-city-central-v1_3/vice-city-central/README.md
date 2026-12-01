# Vice City Central (v1.1)

## Arrancar
```bash
npm install
npm run dev
```

## Cambiar las fotos de los personajes
1. Copia tus imágenes en `public/characters/` con estos nombres: `lucia.jpg`, `jason.jpg`, `brian.jpg`, `cal.jpg`.
2. Recarga la página. Si falta un archivo se muestra un avatar con iniciales.
3. Para otro nombre o formato (`.webp`, `.png`) o un personaje nuevo, edita `src/data.js` (función `photo('archivo.ext')`).

## Votos reales y "fans conectados"
Sin configurar nada, todo funciona en **modo local** (votos y contador solo en tu navegador).
Para que sean compartidos entre visitantes:
1. Crea un proyecto en https://supabase.com y ejecuta `supabase/schema.sql` en el SQL Editor.
2. Copia `.env.example` a `.env` y rellena `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
3. En producción (Vercel, Netlify…) añade esas mismas variables en el panel del hosting.
4. Supabase > Realtime: comprueba que Realtime está activado (para "fans conectados").

## Añadir noticias
Edita el array `news` de `src/data.js` (un párrafo por elemento en `body`).

## Publicar en GitHub Pages
1. Sube el proyecto a un repositorio de GitHub (rama `main`).
2. En el repositorio: **Settings > Pages > Source: GitHub Actions**.
3. (Opcional, para votos compartidos) **Settings > Secrets and variables > Actions** y crea los secretos `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
4. Haz `git push`. El workflow `.github/workflows/deploy.yml` instala, compila y publica solo.
   La web quedará en `https://TUUSUARIO.github.io/NOMBRE-DEL-REPO/`.

Si usas Vercel o Netlify no hace falta nada de esto: comando `npm run build`, carpeta de salida `dist`.

## node_modules
No forma parte del proyecto ni se sube a Git/hosting (`.gitignore`). Si pesa demasiado:
`rm -rf node_modules && npm ci`. Para ahorrar más disco entre proyectos, usa `pnpm`.
