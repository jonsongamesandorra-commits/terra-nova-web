// Categorías disponibles. Para añadir una: nueva línea aquí + regla .tag--nombre en components.css
const TIPOS = {
  progreso: "Progreso",
  novedad: "Novedad",
  comunicado: "Comunicado",
  actualizacion: "Actualización",
  evento: "Evento",
  comunidad: "Comunidad",
  mantenimiento: "Mantenimiento",
};
const fecha = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric" });
const TITULO_LISTA = document.title;

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

function img(src, alt, cls = "post__img") {
  const i = el("img", cls);
  i.src = src; i.alt = alt || ""; i.loading = "lazy";
  return i;
}

function meta(p) {
  const time = el("time", "post__date", fecha.format(new Date(p.fecha)));
  time.dateTime = p.fecha;
  const m = el("p", "post__meta");
  m.append(time, el("span", `tag tag--${TIPOS[p.tipo] ? p.tipo : "otro"}`, TIPOS[p.tipo] || p.tipo));
  return m;
}

// Tarjeta resumida (portada y listado)
function renderPost(p) {
  const post = el("article", `post${p.imagen ? " post--img" : ""}`);
  post.dataset.tipo = p.tipo;
  const href = `noticias.html#${p.id}`;
  const title = el("h3", "post__title");
  const a = el("a", "", p.titulo); a.href = href; title.append(a);
  const more = el("a", "post__more", "Leer más"); more.href = href;
  post.append(meta(p), title, el("p", "post__summary", p.resumen), more);
  if (p.imagen) post.append(img(p.imagen, p.alt, "post__thumb"));
  return post;
}

// Vista de una noticia completa
function renderArticle(p) {
  const art = el("article", "article");
  const back = el("a", "back-link", "Todas las novedades");
  back.href = "noticias.html";
  const foot = el("div", "article__foot");
  const btn = el("a", "button button--dark", "Ver todas las novedades");
  btn.href = "noticias.html";
  foot.append(btn);
  art.append(back, meta(p), el("h1", "article__title", p.titulo), el("p", "article__lead", p.resumen));
  if (p.imagen) art.append(img(p.imagen, p.alt));
  (p.cuerpo || []).forEach((t) => art.append(typeof t === "string" ? el("p", "post__body", t) : img(t.imagen, t.alt)));
  art.append(foot);
  return art;
}

function renderFilter(posts, list) {
  const tipos = [...new Set(posts.map((p) => p.tipo))];
  if (tipos.length < 2) return null;
  const bar = el("div", "news-filter");
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Filtrar por categoría");
  const apply = (t) => {
    [...bar.children].forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tipo === t)));
    list.querySelectorAll(".post").forEach((a) => { a.hidden = t !== "todas" && a.dataset.tipo !== t; });
  };
  ["todas", ...tipos].forEach((t) => {
    const b = el("button", "chip-btn", t === "todas" ? "Todas" : TIPOS[t] || t);
    b.type = "button"; b.dataset.tipo = t;
    b.addEventListener("click", () => apply(t));
    bar.append(b);
  });
  apply("todas");
  return bar;
}

export async function initNews() {
  const latest = document.querySelector("[data-news-latest]");
  const all = document.querySelector("[data-news-all]");
  const host = latest || all;
  if (!host) return;

  let posts;
  try {
    posts = await (await fetch("data/noticias.json", { cache: "no-store" })).json();
  } catch {
    host.textContent = "No se han podido cargar las novedades. Inténtalo de nuevo más tarde.";
    return;
  }
  posts.sort((a, b) => b.fecha.localeCompare(a.fecha));

  if (latest) { // portada: solo la más reciente
    if (posts[0]) host.replaceChildren(renderPost(posts[0]));
    return;
  }

  const head = document.querySelector(".page-head");
  const render = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const post = posts.find((p) => p.id === id);
    if (post) {
      head.hidden = true;
      document.title = `${post.titulo} — Terra Nova`;
      host.replaceChildren(renderArticle(post));
    } else {
      head.hidden = false;
      document.title = TITULO_LISTA;
      const list = el("div", "news-list");
      list.append(...posts.map(renderPost));
      const bar = renderFilter(posts, list);
      host.replaceChildren(...(bar ? [bar] : []), list);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  window.addEventListener("hashchange", render);
  render();
}
