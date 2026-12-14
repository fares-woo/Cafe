const filter = document.getElementById("filter");

const filters = [
    { label: "Everything", category: "all" },
    { label: "Coffee", category: "coffee" },
    { label: "Tea", category: "tea" },
    { label: "Pastries", category: "pastry" },
];

filter.innerHTML = filters.map(({ label, category }, index) => `
    <button class="filterItem ${index === 0 ? "active" : ""}" type="button" data-category="${category}" aria-pressed="${index === 0}">
        ${label}
    </button>
`).join("");

filter.addEventListener("click", (event) => {
    const selectedFilter = event.target.closest(".filterItem");
    if (!selectedFilter) return;

    filter.querySelectorAll(".filterItem").forEach((item) => {
        const isSelected = item === selectedFilter;
        item.classList.toggle("active", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
    });

    document.querySelectorAll("#menu .product-card").forEach((card) => {
        card.hidden = selectedFilter.dataset.category !== "all"
            && card.dataset.category !== selectedFilter.dataset.category;
    });
});