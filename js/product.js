const product = document.getElementById("product");

product.innerHTML = `
    <div class="grid"></div>
`;

const grid = document.querySelector(".grid");

const products = [
    {
        id: 1,
        title: "your product",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 2,
        title: "your product",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    },
    {
        id: 3,
        title: "your product",
        description: "Discover a selection of freshly prepared dishes made with quality ingredients and flavors you'll love."
    }
]

products.forEach((item) => {
    const article = document.createElement("article");
    article.className = "card";

    const img = document.createElement("img");
    img.src = "";
    img.alt = item.title;
    img.loading = "lazy";

    const div = document.createElement("div");
    div.className = "content";

    const h2 = document.createElement("h2");
    h2.textContent = item.title

    const p = document.createElement("p");
    p.textContent = item.description

    div.append(h2, p);
    article.append(img, div);
    grid.appendChild(article);
});