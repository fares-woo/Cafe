const menu = document.getElementById("menu");

menu.innerHTML = `
    <div class="grid"></div>
`;

const grid = menu.querySelector(".grid");

const products = [
    {
        id: 1,
        title: "Espresso",
        description: "A rich, full-bodied shot made from freshly ground coffee beans."
    },
    {
        id: 2,
        title: "Cappuccino",
        description: "Smooth espresso balanced with steamed milk and a soft layer of foam."
    },
    {
        id: 3,
        title: "Cafe Latte",
        description: "A comforting espresso with silky steamed milk, made fresh to order."
    },
    {
        id: 4,
        title: "Cafe Latte",
        description: "A comforting espresso with silky steamed milk, made fresh to order."
    },
    {
        id: 5,
        title: "Cafe Latte",
        description: "A comforting espresso with silky steamed milk, made fresh to order."
    },
    {
        id: 6,
        title: "Cafe Latte",
        description: "A comforting espresso with silky steamed milk, made fresh to order."
    },
    {
        id: 7,
        title: "Cafe Latte",
        description: "A comforting espresso with silky steamed milk, made fresh to order."
    },
    {
        id: 8,
        title: "Cafe Latte",
        description: "A comforting espresso with silky steamed milk, made fresh to order."
    },
    {
        id: 9,
        title: "Cafe Latte",
        description: "A comforting espresso with silky steamed milk, made fresh to order."
    },
];

products.forEach((item) => {
    const article = document.createElement("article");
    article.className = "card";

    const image = document.createElement("div");
    image.className = "menu-image";
    image.setAttribute("role", "img");
    image.setAttribute("aria-label", item.title);

    const content = document.createElement("div");
    content.className = "content";

    const title = document.createElement("h2");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.description;

    content.append(title, description);
    article.append(image, content);
    grid.appendChild(article);
});