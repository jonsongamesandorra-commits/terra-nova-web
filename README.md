# Terra Nova — web oficial

Sitio estático (HTML + CSS + JS, sin build) publicado con GitHub Pages en `www.terranova-mc.es`.
Para probarlo en local usa Live Server (VS Code): los datos se cargan con `fetch`, no funciona abriendo el HTML con doble clic.

## Publicar una novedad (sin tocar código)
En GitHub abre `data/noticias.json`, pulsa el lápiz, añade la entrada **al principio de la lista** (entre `[` y la primera `{`) y pulsa *Commit changes*. En 1-2 minutos está online.

```json
{
  "id": "slug-unico-sin-espacios",
  "fecha": "2026-12-05",
  "tipo": "progreso",
  "titulo": "Título de la noticia",
  "resumen": "Una o dos frases que salen en la portada.",
  "imagen": "assets/images/noticias/mi-imagen.webp",
  "alt": "Descripción de la imagen",
  "cuerpo": [
    "Primer párrafo.",
    { "imagen": "assets/images/noticias/otra.webp", "alt": "Otra imagen dentro del texto" },
    "Segundo párrafo."
  ]
}
```
- `tipo`: `progreso`, `comunicado` o `novedad`. `imagen`, `alt` y `cuerpo` son opcionales.
- Cada entrada va separada de la siguiente por una **coma**; la última no lleva coma. Si falta una coma o comilla, la página mostrará "No se han podido cargar las novedades".
- Imágenes: súbelas a `assets/images/noticias/` (WebP o JPG, 1600×900, menos de 300 KB).
- La portada enseña las 3 últimas por fecha; `noticias.html`, todas.

## Activar Discord, wiki y servidor
Edita `data/site.json`; cada botón "pronto" se activa solo:
`{ "discord": "https://discord.gg/XXXX", "wiki": "https://wiki.terranova-mc.es", "server": "play.terranova-mc.es" }`

## Capturas, fondo del inicio y FAQ
- Galería: guarda las capturas en `assets/images/galeria/` y cambia cada `<figure class="shot shot--empty">…` de `index.html` por `<figure class="shot"><img src="assets/images/galeria/x.webp" alt="…" loading="lazy"><figcaption>…</figcaption></figure>`.
- Fondo del inicio: guarda `assets/images/hero.webp` (2560×1440, menos de 400 KB) y en `index.html` cambia `<section class="hero" id="inicio">` por `<section class="hero hero--photo" id="inicio">`.
- Preguntas frecuentes: cada una es un bloque `<details class="qa"><summary>Pregunta</summary><p>Respuesta</p></details>` en `index.html`.

## No subir al repo
`VentureChat/`, `.jar`, `PlayerData/` (están en `.gitignore`).
