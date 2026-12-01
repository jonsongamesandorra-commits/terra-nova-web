export function setCurrentYear() {
  const yearElement = document.querySelector("[data-current-year]");
  if (yearElement) yearElement.textContent = new Date().getFullYear();
}
