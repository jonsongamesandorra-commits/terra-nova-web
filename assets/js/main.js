import { initMobileMenu } from "./modules/mobile-menu.js";
import { setCurrentYear } from "./modules/current-year.js";
import { initActiveNav } from "./modules/active-nav.js";
import { initLinks } from "./modules/links.js";
import { initNews } from "./modules/news.js";
import { initFaq } from "./modules/faq.js";
import { initTeam } from "./modules/team.js";

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  setCurrentYear();
  initActiveNav();
  initLinks();
  initNews();
  initFaq();
  initTeam();
});
