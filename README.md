# José Campos · oksoyjose.cl

Sitio personal construido con Astro 7 y Tailwind CSS 4 (plugin de Vite).

- `/`: perfil profesional, experiencia y proyectos.
- `/personal`: «Sí, soy José», álbum y espacio personal.
- `/portfolio`: redirección de compatibilidad al inicio.

## Desarrollo

Usar Node.js 26 (`fnm use 26`). La versión está definida en `.nvmrc` y
`engines.node` de `package.json`.

```sh
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` ejecuta la comprobación de Astro y genera el sitio estático en `dist/`.

## Agregar fotos al álbum personal

1. Copiar la imagen a `src/assets/personal/` conservando su nombre original.
2. En `src/data/personal-photos.ts`, importar la imagen y añadir una entrada a
   `personalPhotos` con `image`, `caption` (texto visible) y `alt` (descripción
   accesible). La foto del milodón sirve como ejemplo.
3. Mover la entrada a la posición deseada: la lista define el orden del álbum.
   Usar `wide: true` si debe ocupar dos columnas.
4. Ejecutar `npm run build`, revisar con `npm run preview` y publicar por el flujo
   habitual del sitio.

Astro genera las versiones optimizadas para la galería y el visor. Las fotos que
no aparecen en la lista no se muestran automáticamente.

## Dominio e indexación

El dominio definitivo se define en `site` dentro de `astro.config.mjs`:
`https://oksoyjose.cl`. Las URLs canónicas, metadatos, sitemap y robots.txt
se generan a partir de esa configuración.

- `/sitemap.xml`: incluye el inicio y `/personal`; excluye errores y redirecciones.
- `/robots.txt`: permite el rastreo e indica la ubicación del sitemap.
- El inicio incluye datos estructurados `WebSite`, `ProfilePage` y `Person`.
- La página 404 declara `noindex`.

Al añadir una página pública que deba indexarse, actualizar la lista de rutas en
`src/pages/sitemap.xml.ts`. No se generan fechas de modificación ficticias.

## Google Search Console: después de publicar

1. Publicar el contenido de `dist/` en el hosting de `oksoyjose.cl` con HTTPS.
2. Comprobar que `/` y `/personal` responden con HTTP 200, y que una URL inexistente
   responde con HTTP 404. No usar una regla que devuelva el inicio para cualquier URL.
3. Si se mantienen otros dominios o `www`, configurar redirecciones permanentes en
   el hosting hacia `https://oksoyjose.cl`, conservando la ruta. Comprobar también
   la redirección de `/portfolio` al inicio; en hosting estático Astro genera una
   redirección HTML, y una redirección HTTP permanente debe configurarse en el hosting.
4. Añadir una propiedad de tipo **Dominio** para `oksoyjose.cl` en Search Console.
5. Copiar el registro TXT de verificación proporcionado por Google al proveedor DNS
   del dominio y completar la verificación. El valor es específico de la cuenta;
   no se incluye ningún token inventado en el proyecto.
6. En **Sitemaps**, enviar `https://oksoyjose.cl/sitemap.xml`.
7. Inspeccionar `https://oksoyjose.cl/` y `https://oksoyjose.cl/personal` con la prueba
   de URL publicada y solicitar su indexación.
8. Revisar después los informes de indexación. Enviar el sitemap o solicitar la
   indexación no garantiza que Google indexe las páginas ni una posición concreta.

Estos cambios preparan los archivos del sitio. No crean una propiedad de Search
Console, no cambian DNS y no publican automáticamente.
