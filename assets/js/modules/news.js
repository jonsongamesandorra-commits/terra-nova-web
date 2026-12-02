const TIPOS = { progreso: "Progreso", comunicado: "Comunicado", novedad: "Novedad" };
const fecha = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", year: "numeric" });

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

function img(src, alt) {
  const i = el("img", "post__img");
  i.src = src; i.alt = alt || ""; i.loading = "lazy";
  return i;
}

function renderPost(p, full) {
  const post = el("article", "post");
  post.id = p.id;
  const time = el("time", "post__date", fecha.format(new Date(p.fecha)));
  time.dateTime = p.fecha;
  post.append(Object.assign(el("p", "post__meta"), {}));
  post.firstChild.append(time, el("span", `tag tag--${p.tipo}`, TIPOS[p.tipo] || p.tipo));
  const title = el("h3", "post__title");
  if (full) title.textContent = p.titulo;
  else { const a = el("a", "", p.titulo); a.href = `noticias.html#${p.id}`; title.append(a); }
  post.append(title, el("p", "post__summary", p.resumen));
  if (p.imagen) post.append(img(p.imagen, p.alt));
  if (full) (p.cuerpo || []).forEach((t) => post.append(typeof t === "string" ? el("p", "post__body", t) : img(t.imagen, t.alt)));
  return post;
}

export async function initNews() {
  const latest = document.querySelector("[data-news-latest]");
  const host = latest || document.querySelector("[data-news-all]");
  if (!host) return;
  try {
    const posts = await (await fetch("data/noticias.json", { cache: "no-store" })).json();
    posts.sort((a, b) => b.fecha.localeCompare(a.fecha));
    host.replaceChildren(...(latest ? posts.slice(0, 3) : posts).map((p) => renderPost(p, !latest)));
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch {
    host.textContent = "No se han podido cargar las novedades. Inténtalo de nuevo más tarde.";
  }
}
