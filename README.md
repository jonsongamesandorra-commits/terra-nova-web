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
- La portada enseña solo la más reciente. `noticias.html` lista todas y cada una se abre en su propia vista (`noticias.html#id`), con botón para volver al listado.

## Activar Discord, wiki y servidor
Edita `data/site.json`; cada botón "pronto" se activa solo:
`{ "discord": "https://discord.gg/XXXX", "wiki": "https://wiki.terranova-mc.es", "server": "play.terranova-mc.es" }`

## Capturas, fondo del inicio y FAQ
- Galería: guarda las capturas en `assets/images/galeria/` y cambia cada `<figure class="shot shot--empty">…` de `index.html` por `<figure class="shot"><img src="assets/images/galeria/x.webp" alt="…" loading="lazy"><figcaption>…</figcaption></figure>`.
- Fondo del inicio: guarda `assets/images/hero.webp` (2560 px de ancho, menos de 400 KB); ya está activado con la clase `hero--photo` en `index.html`.
- Preguntas frecuentes: cada una es un bloque `<details class="qa"><summary>Pregunta</summary><p>Respuesta</p></details>` en `index.html`.

## No subir al repo
`VentureChat/`, `.jar`, `PlayerData/` (están en `.gitignore`).

## Categorías de noticias
`progreso`, `novedad`, `comunicado`, `actualizacion`, `evento`, `comunidad`, `mantenimiento`. En `noticias.html` aparecen filtros automáticos con las que uses. Para crear otra: añade una línea en `TIPOS` (`assets/js/modules/news.js`) y una regla `.tag--nombre` en `components.css`.

## Preguntas frecuentes
Viven en `index.html`, agrupadas en `<div class="faq__group" data-title="Nombre del grupo">`. Cada grupo es una pestaña. Para añadir una pregunta, copia un bloque `<details class="qa" name="faq">…</details>` dentro del grupo que quieras.

## Galería y wiki ocultas
La galería está oculta (`hidden` en `index.html` y fuera del menú) hasta que haya capturas reales. Los enlaces a la wiki aparecen solos cuando rellenes `"wiki"` en `data/site.json`.

## Equipo
Edita `data/equipo.json`: `{ "nick": "NickJava", "rol": "Rol", "descripcion": "Opcional, una frase" }`. La cara se obtiene sola a partir del nick (Minotar, y MC-Heads si falla; si ambos fallan, una cara genérica). El primero de la lista se destaca como Owner. Los nicks de Bedrock no funcionan.
