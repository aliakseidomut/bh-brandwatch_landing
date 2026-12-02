const header = document.querySelector(".site-header");
const menu = header.querySelector(".menu-button");
const navigation = header.querySelector(".site-nav");

function isMenuOpen() {
  return menu.getAttribute("aria-expanded") === "true";
}

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}

menu.hidden = false;
menu.addEventListener("click", () => setMenu(!isMenuOpen()));

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a") && isMenuOpen()) setMenu(false);
});

document.addEventListener("click", (event) => {
  if (!header.contains(event.target) && isMenuOpen()) setMenu(false);
});

header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isMenuOpen()) {
    setMenu(false);
    menu.focus();
  }
});

window.matchMedia("(max-width: 820px)").addEventListener("change", () => setMenu(false));
