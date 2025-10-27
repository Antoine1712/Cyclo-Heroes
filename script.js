// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navMobile = document.getElementById("navMobile");

menuToggle.addEventListener("click", () => {
  navMobile.classList.toggle("hidden");
});

// Panier
let cart = [];
const cartCount = document.getElementById("cartCount");

function addToCart(product) {
  const existing = cart.find(p => p.id === product.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartCount();
}

function updateCartCount() {
  let total = cart.reduce((acc, p) => acc + p.qty, 0);
  cartCount.textContent = total;
}

// Produits
const PRODUCTS = [
  {id: "p1", title: "Vélo Route Pro Carbon Spider-Man", price: "1299 €", image: "images/Vélo-Route-Pro-Carbon.jpg"},
  {id: "p2", title: "VTT Trail Expert Superman", price: "1599 €", image: "images/VTT-Trail-Expert-Superman.jpg"},
  {id: "p3", title: "Vélo Ville Hollandais Captain America", price: "699 €", image: "images/street-low-premium.jpg"},
];

const productsContainer = document.getElementById("productsContainer");
PRODUCTS.forEach(p => {
  let div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `
    <img src="${p.image}" alt="${p.title}">
    <h3>${p.title}</h3>
    <p>${p.price}</p>
    <button class="btn-primary">Ajouter</button>
  `;
  div.querySelector("button").addEventListener("click", () => addToCart(p));
  productsContainer.appendChild(div);
});
