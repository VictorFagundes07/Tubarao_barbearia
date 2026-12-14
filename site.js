const header = document.querySelector(".site-header");
const menu = header.querySelector(".menu-toggle");
const navigation = header.querySelector(".site-nav");
const mobileLayout = window.matchMedia("(max-width: 700px)");

header.classList.add("menu-ready");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}

function menuIsOpen() {
  return menu.getAttribute("aria-expanded") === "true";
}

menu.addEventListener("click", () => setMenu(!menuIsOpen()));
mobileLayout.addEventListener("change", () => setMenu(false));

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !menuIsOpen()) return;

  setMenu(false);
  const destination = document.querySelector(link.hash);
  if (destination) {
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !menuIsOpen()) return;
  setMenu(false);
  menu.focus();
});

document.addEventListener("pointerdown", (event) => {
  if (menuIsOpen() && !header.contains(event.target)) setMenu(false);
});
