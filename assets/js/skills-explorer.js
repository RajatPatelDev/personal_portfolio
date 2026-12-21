/** Skills Explorer: filters skill-area cards without changing their source order. */
export function initSkillsExplorer() {
  const explorer = document.querySelector("[data-skills-explorer]");
  if (!explorer) return;

  const filters = [...explorer.querySelectorAll("[data-skill-filter]")];
  const cards = [...explorer.querySelectorAll("[data-skill-card]")];
  const result = explorer.querySelector("[data-skill-result]");

  const applyFilter = (selected) => {
    let visible = 0;
    cards.forEach((card) => {
      const matches = selected === "all" || card.dataset.skillCard === selected;
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    filters.forEach((filter) => {
      const active = filter.dataset.skillFilter === selected;
      filter.classList.toggle("is-active", active);
      filter.setAttribute("aria-pressed", String(active));
    });

    if (result) {
      const label = selected === "all"
        ? "all four skill areas"
        : filters.find((filter) => filter.dataset.skillFilter === selected)?.textContent.trim() || "selected area";
      result.textContent = `Showing ${visible} of ${cards.length} skill areas · ${label}.`;
    }
  };

  filters.forEach((filter) => {
    filter.addEventListener("click", () => applyFilter(filter.dataset.skillFilter));
  });
}
