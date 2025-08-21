const products = [
    { id: "1", name: "Coca-Cola 500ml", category: "coca", price: 820 },
    { id: "2", name: "Coca-Cola 1.5L", category: "coca", price: 1640 },
    { id: "3", name: "Sprite 500ml", category: "sprite", price: 800 },
    { id: "4", name: "Sprite 1.5L", category: "sprite", price: 1320 },
    { id: "5", name: "Fanta 1L", category: "fanta", price: 1190 },
    { id: "6", name: "Coca-Cola Zero 1.5L", category: "coca", price: 1560 },
];

export const getProducts = () =>
    new Promise((resolve) => {
        setTimeout(() => resolve(products), 1500);
    });

export const getProductById = (id) =>
    new Promise((resolve) => {
        setTimeout(() => resolve(products.find((p) => p.id === id)), 1500);
    });