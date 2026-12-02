// Pinta al equipo desde data/equipo.json. La cara se pide por nick; si un servicio falla, prueba el siguiente.
const FUENTES = [
  (n) => `https://minotar.net/helm/${encodeURIComponent(n)}/160.png`,
  (n) => `https://mc-heads.net/avatar/${encodeURIComponent(n)}/160`,
  () => "assets/images/equipo/default.svg",
];

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
}

function skin(nick) {
  const img = el("img", "member__skin");
  let intento = 0;
  img.alt = ""; img.width = 112; img.height = 112; img.loading = "lazy";
  img.src = FUENTES[0](nick);
  img.addEventListener("error", () => {
    intento += 1;
    if (intento < FUENTES.length) img.src = FUENTES[intento](nick);
  });
  return img;
}

export async function initTeam() {
  const host = document.querySelector("[data-team]");
  if (!host) return;
  try {
    const equipo = await (await fetch("data/equipo.json", { cache: "no-store" })).json();
    host.replaceChildren(...equipo.map((m) => {
      const card = el("article", "member");
      card.append(skin(m.nick), el("h3", "member__nick", m.nick), el("p", "member__role", m.rol));
      if (m.descripcion) card.append(el("p", "member__desc", m.descripcion));
      return card;
    }));
  } catch {
    host.textContent = "No se ha podido cargar el equipo.";
  }
}
