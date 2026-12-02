# DEVLOG · Vice City Central

Notas del proceso para un posible artículo posterior. Este documento registra decisiones; no es el artículo.

## Backend local

- IndexedDB usa la API nativa del navegador para evitar una dependencia en el backend del cliente. El esquema versión 1 queda listo para futuras migraciones.
- Se separaron las operaciones de base de datos en `src/db/repository.js`; los componentes solo usan hooks o el repositorio.
- Si IndexedDB falla, los datos nuevos siguen disponibles durante la sesión en memoria. La interfaz muestra un aviso y la migración conserva intactas las claves antiguas mientras no confirme una copia persistente.
- La migración de votos, contadores, favoritos e identificador local se ejecuta una sola vez. Los votos y su contador se escriben en una transacción.
- Supabase sigue siendo opcional: solo se intenta sincronizar votos y presencia cuando se configuran sus variables de entorno.

## Secciones nuevas

- Se añadieron fichas profundas, notas privadas, favoritos, búsqueda global, cronología, esquema SVG de Leonida, comparador, quiz y colección personal.
- «Lo más votado» es el apartado adicional porque se calcula con el contador disponible y no necesita inventar datos del juego.
- La API nativa se cubre con pruebas Vitest y fake-indexeddb para voto único, favoritos, notas, copia JSON y migración.

## Pulido y despliegue

- Las páginas nuevas se cargan con `React.lazy` y `Suspense`; se añadieron foco visible, metadatos de página y estilos móviles.
- El mapa es un diagrama orientativo propio, no un mapa oficial. Las Mini Stories siguen separadas de personajes y lugares del juego.
- Se limpió el ZIP de distribución, se ignoró `dist/` y se corrigió el nombre de `lori.jpg` en `LEEME.txt`.
- La compilación y las pruebas deben ejecutarse con Node.js usando `npm run build` y `npm test`.
