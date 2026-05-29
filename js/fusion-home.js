document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll("[data-doc-filter]");
  const docRows = document.querySelectorAll(".fusion-doc-table tbody tr");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.docFilter;
      filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      docRows.forEach((row) => {
        const shouldShow = filter === "all" || row.dataset.docKind === filter;
        row.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  document.querySelectorAll(".fusion-check-button").forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      const checked = button.classList.toggle("is-checked");
      button.setAttribute("aria-pressed", checked ? "true" : "false");
    });
  });
});
