const header = document.getElementById("header");
const routes = {
    Home: "index.html",
    Menu: "src/pages/menu/menu.html",
    About: "src/pages/about/about.html",
    Contact: "src/pages/contact/contact.html",
};

header.innerHTML = `
    <a class="logo" href="${routes.Home}">Logo</a>
    <ul class="list"></ul>
    <button class="btn" type="button" aria-label="Shopping cart">
        <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
    </button>
`;

const list = document.querySelector(".list");

const content = Object.keys(routes);
content.forEach((item) => {
    const li = document.createElement("li");

    const a = document.createElement("a");
    a.textContent = item;
    a.href = routes[item];

    li.append(a);
    list.append(li);
});