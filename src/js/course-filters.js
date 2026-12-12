// ==============================
// FILTRADO ACCESIBLE DE CURSOS
// ==============================

export function initCourseFilters() {
  const filterButtons = Array.from(
    document.querySelectorAll("[data-course-filter]")
  );
  const grid = document.querySelector(".courses-grid");
  const cards = Array.from(
    document.querySelectorAll(".courses-grid .course-card[data-category]")
  );
  const statusEl = document.querySelector(".courses-filters__status");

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

    grid.classList.toggle("courses-grid--single", visibleCount === 1);

    filterButtons.forEach((btn) => {
      const isSelected = btn === activeButton;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    if (statusEl) {
      if (category === "all") {
        statusEl.textContent = `Mostrando los ${visibleCount} programas del catálogo`;
      } else {
        const label = activeButton.textContent.trim();
        statusEl.textContent = `Mostrando ${visibleCount} ${
          visibleCount === 1 ? "programa" : "programas"
        } en ${label}`;
      }
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.dataset.courseFilter || "all", btn);
    });
  });
}

initCourseFilters();
