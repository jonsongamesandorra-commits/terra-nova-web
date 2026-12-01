# Terra Nova — web oficial

Sitio estático (HTML + CSS + JS, sin dependencias ni build) para GitHub Pages en `www.terranova-mc.es`.
Para verlo en local usa Live Server (VS Code) o `python3 -m http.server`: los datos se cargan con `fetch`, así que no funciona abriendo el archivo directamente.

## Publicar una novedad
Edita `data/noticias.json` y añade un objeto al principio:
`{ "id": "slug-unico", "fecha": "2026-11-20", "tipo": "progreso", "titulo": "…", "resumen": "…", "cuerpo": ["párrafo 1", "párrafo 2"] }`
Tipos: `progreso`, `comunicado`, `novedad`. La portada muestra las 3 últimas; `noticias.html`, todas.

## Activar Discord, wiki y servidor
Rellena `data/site.json`. Cada botón "pronto" se activa solo:
`{ "discord": "https://discord.gg/…", "wiki": "https://wiki.terranova-mc.es", "server": "play.terranova-mc.es" }`

## Añadir capturas
Guarda las imágenes en `assets/images/galeria/` (WebP, 1600×900, <300 KB) y en `index.html` cambia cada
`<figure class="shot shot--empty"><figcaption>…</figcaption></figure>` por
`<figure class="shot"><img src="assets/images/galeria/nombre.webp" alt="Descripción" loading="lazy"><figcaption>…</figcaption></figure>`

## Antes de publicar
- Revisar textos y añadir aviso legal/privacidad si se recogen datos.
- No subir `VentureChat/`, `.jar` ni `PlayerData/` (en `.gitignore`).
