const productSection = document.getElementById("product");
const featuredProducts = window.cafeProducts.filter((product) => product.featured);

productSection.insertAdjacentHTML("beforeend", `
    <div class="product-grid">
        ${featuredProducts.map((product) => `
            <article class="product-card">
                <div class="product-art product-art-${product.category}" aria-hidden="true">
                    <i class="fa-solid ${product.icon}"></i>
                </div>
                <div class="product-content">
                    <div class="product-title-row">
                        <h3>${product.title}</h3>
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                    </div>
                    <p>${product.description}</p>
                    <a class="product-link" href="src/pages/menu/menu.html">
                        View menu <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </a>
                </div>
            </article>
        `).join("")}
    </div>
`);
