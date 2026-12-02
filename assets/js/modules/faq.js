// Convierte los grupos de preguntas en pestañas (sin JS se ven todas seguidas)
export function initFaq() {
  const root = document.querySelector("[data-faq]");
  const tabs = document.querySelector("[data-faq-tabs]");
  if (!root || !tabs) return;
  const groups = [...root.querySelectorAll(".faq__group")];
  const show = (i) => {
    groups.forEach((g, n) => { g.hidden = n !== i; });
    [...tabs.children].forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
  };
  groups.forEach((g, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip-btn"; b.textContent = g.dataset.title;
    b.addEventListener("click", () => show(i));
    tabs.append(b);
  });
  root.classList.add("is-tabbed");
  show(0);
}
