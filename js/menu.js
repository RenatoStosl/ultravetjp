// Header shadow and mobile menu. A classic script on purpose: it must work
// even where ES modules don't load (a page opened from disk, an old browser,
// a module that fails), because the menu is the only way to the nav on phones.
"use strict";
{
  const topo = document.getElementById("topo");
  const menu = document.getElementById("menu");
  const toggle = document.getElementById("menu-toggle");

  const onScroll = () => topo && topo.classList.toggle("is-scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (menu && toggle) {
    const setMenu = (open) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };
    const isOpen = () => menu.classList.contains("is-open");

    toggle.addEventListener("click", () => setMenu(!isOpen()));
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("click", (e) => {
      if (isOpen() && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });
  }
}
