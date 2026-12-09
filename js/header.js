const header = document.getElementById("header");

header.innerHTML = `
    <a class="logo" href="index.html">Logo</a>
    <ul class="list"></ul>
    <button class="btn" type="button" aria-label="Shopping cart">
        <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
    </button>
`;

const list = document.querySelector(".list");

const content = ["Home", "Menu", "About", "Contact"];
content.forEach((item) => {
    const li = document.createElement("li");

    const a = document.createElement("a");
    a.textContent = item;
    a.href = `${item.toLowerCase()}.html`;
    if (item === "Home") {
        a.href = "index.html";
    }

    li.append(a);
    list.append(li);
});