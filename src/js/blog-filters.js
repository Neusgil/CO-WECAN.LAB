// ==============================
// FILTRADO ACCESIBLE DEL BLOG
// ==============================

export function initBlogFilters() {
  const filterButtons = Array.from(
    document.querySelectorAll("[data-blog-filter]")
  );
  const grid = document.querySelector(".blog-grid");
  const cards = Array.from(
    document.querySelectorAll(".blog-grid .blog-card[data-category]")
  );
  const statusEl = document.querySelector(".blog-filters__status");

  if (!filterButtons.length || !grid || !cards.length) {
    return;
  }

  const applyFilter = (category, activeButton) => {
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = category === "all" || card.dataset.category === category;
      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
      }
    });

    grid.classList.toggle("blog-grid--filtered", category !== "all");
    grid.classList.toggle("blog-grid--single", visibleCount === 1);

    filterButtons.forEach((btn) => {
      const isSelected = btn === activeButton;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    if (statusEl) {
      if (category === "all") {
        statusEl.textContent = `Mostrando los ${visibleCount} artículos publicados`;
      } else {
        const label = activeButton.textContent.trim();
        statusEl.textContent = `Mostrando ${visibleCount} ${
          visibleCount === 1 ? "artículo" : "artículos"
        } en ${label}`;
      }
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.dataset.blogFilter || "all", btn);
    });
  });
}

initBlogFilters();
