const header = document.getElementById("header");
const routes = {
    Home: "index.html",
    Menu: "src/pages/menu/menu.html",
    About: "src/pages/about/about.html",
    Contact: "src/pages/contact/contact.html",
};

header.innerHTML = `
    <a class="logo" href="${routes.Home}" aria-label="Cafe home">Cafe<span>.</span></a>
    <nav aria-label="Main navigation">
        <ul class="list"></ul>
    </nav>
    <a class="header-cta" href="${routes.Menu}">Order a coffee</a>
`;

const list = header.querySelector(".list");
const currentPage = window.location.pathname;

Object.entries(routes).forEach(([item, route]) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = item;
    a.href = route;
    if (new URL(route, document.baseURI).pathname === currentPage) {
        a.setAttribute("aria-current", "page");
    }

    li.append(a);
    list.append(li);
});