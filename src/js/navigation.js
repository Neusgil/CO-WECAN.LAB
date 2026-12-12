// ==============================
// NAVEGACIÓN MÓVIL Y DESKTOP REUTILIZABLE
// ==============================

function initNavigationMenu(toggleSelector, navSelector, desktopMinWidth) {
  const menuToggle = document.querySelector(toggleSelector);
  const nav = document.querySelector(navSelector);

  if (!menuToggle || !nav) return;

  const desktopQuery = window.matchMedia(`(min-width: ${desktopMinWidth}px)`);

  const setMenuState = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    nav.hidden = desktopQuery.matches ? false : !open;
  };

  const syncWithViewport = () => {
    if (desktopQuery.matches) {
      nav.hidden = false;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    } else {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      nav.hidden = !isOpen;
    }
  };

  syncWithViewport();
  desktopQuery.addEventListener("change", syncWithViewport);

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      !desktopQuery.matches &&
      menuToggle.getAttribute("aria-expanded") === "true"
    ) {
      setMenuState(false);
      menuToggle.focus();
    }
  });
}

initNavigationMenu(".menu-toggle", ".academy-nav", 1200);
initNavigationMenu(".header__toggle", ".header__nav", 768);
