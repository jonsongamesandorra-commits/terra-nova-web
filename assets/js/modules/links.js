// Activa los enlaces marcados con data-link cuando tienen valor en data/site.json
export async function initLinks() {
  let cfg = {};
  try { cfg = await (await fetch("data/site.json", { cache: "no-store" })).json(); } catch (err) { console.warn("Terra Nova: no se pudo leer data/site.json", err); return; }

  document.querySelectorAll("[data-link]").forEach((el) => {
    const value = cfg[el.dataset.link];
    if (!value) return;
    el.hidden = false;
    el.classList.remove("is-soon");
    el.removeAttribute("aria-disabled");
    el.removeAttribute("title");
    if (el.dataset.link === "server") {
      el.addEventListener("click", async () => {
        const label = el.querySelector(".when-ready");
        try { await navigator.clipboard.writeText(value); label.textContent = "¡IP copiada!"; }
        catch { label.textContent = value; }
        setTimeout(() => { label.textContent = "Copiar IP"; }, 2000);
      });
    } else {
      el.href = value; el.target = "_blank"; el.rel = "noopener";
    }
  });
}
