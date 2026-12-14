const menu = document.getElementById("menu");

const products = window.cafeProducts;
const grid = document.createElement("div");
grid.className = "product-grid";
grid.setAttribute("aria-live", "polite");

products.forEach((item) => {
    const article = document.createElement("article");
    article.className = "product-card";
    article.dataset.category = item.category;
    article.innerHTML = `
        <div class="product-art product-art-${item.category}" aria-hidden="true">
            <i class="fa-solid ${item.icon}"></i>
        </div>
        <div class="product-content">
            <div class="product-title-row">
                <h2>${item.title}</h2>
                <span class="product-price">$${item.price.toFixed(2)}</span>
            </div>
            <p>${item.description}</p>
        </div>
    `;
    grid.append(article);
});

menu.append(grid);