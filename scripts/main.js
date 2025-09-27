// ----- Variables principales -----
let catalog = [];
let cart = [];

// ----- LocalStorage -----
function saveData() {
  localStorage.setItem("catalog", JSON.stringify(catalog));
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadData() {
  const c = localStorage.getItem("catalog");
  const k = localStorage.getItem("cart");
  if (c) catalog = JSON.parse(c);
  if (k) cart = JSON.parse(k);
}

// ----- Funciones de catálogo -----
function addProduct(name, price) {
  const newProduct = {
    id: Date.now(),
    name: name,
    price: Number(price),
  };
  catalog.push(newProduct);
  saveData();
  renderCatalog();
}

function renderCatalog() {
  const catalogEl = document.getElementById("catalog");
  catalogEl.innerHTML = "";

  if (catalog.length === 0) {
    catalogEl.innerHTML =
      "<p><small>No hay productos en el catálogo.</small></p>";
    return;
  }

  catalog.forEach((prod) => {
    const card = document.createElement("article");
    card.className = "product";
    const nameCapitalized =
      prod.name.charAt(0).toUpperCase() + prod.name.slice(1);
    card.innerHTML = `
      <h3>${nameCapitalized}</h3>
      <p>Precio: $${prod.price.toFixed(2)}</p>
      <button class="btn-primary left" onclick="addToCart(${
        prod.id
      })">Agregar al carrito</button>
      <button class="btn-danger left" onclick="removeToCatalog(${
        prod.id
      })">Eliminar del catalogo</button>
    `;

    catalogEl.appendChild(card);
  });
}

// ----- Funciones de carrito -----
function addToCart(productId) {
  const item = cart.find((p) => p.productId === productId);
  if (item) {
    item.qty++;
  } else {
    cart.push({ productId, qty: 1 });
  }
  saveData();
  renderCart();
}

function removeToCatalog(productId) {
  catalog = catalog.filter((p) => p.id !== productId);
  removeFromCart(productId);
  renderCatalog();
}

function removeFromCart(productId) {
  cart = cart.filter((p) => p.productId !== productId);
  saveData();
  renderCart();
}

function clearCart() {
  cart = [];
  saveData();
  renderCart();
}

function cartTotal() {
  let total = 0;
  cart.forEach((item) => {
    const product = catalog.find((p) => p.id === item.productId);
    if (product) {
      total += product.price * item.qty;
    }
  });
  return total;
}

function renderCart() {
  const cartEl = document.getElementById("cart-list");
  const cartTotalEl = document.getElementById("cart-total");

  cartEl.innerHTML = "";

  if (cart.length === 0) {
    cartEl.innerHTML = "<p><small>El carrito está vacío.</small></p>";
    cartTotalEl.textContent = "$0.00";
    return;
  }

  cart.forEach((item) => {
    const product = catalog.find((p) => p.id === item.productId);
    if (product) {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <strong>${product.name}</strong> - $${product.price.toFixed(2)} x ${
        item.qty
      }
        <button onclick="removeFromCart(${product.id})">Eliminar</button>
      `;
      cartEl.appendChild(row);
    }
  });

  cartTotalEl.textContent = "$" + cartTotal().toFixed(2);
}

// ----- Eventos -----
document
  .getElementById("product-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("product-name").value.trim();
    const price = document.getElementById("product-price").value;

    if (name === "" || isNaN(price) || price < 0) {
      alert("Ingresa un nombre válido y un precio mayor o igual a 0");
      return;
    }

    addProduct(name, price);
    this.reset();
  });

document.getElementById("clear-cart").addEventListener("click", clearCart);

// ----- Inicialización -----
function init() {
  loadData();
  renderCatalog();
  renderCart();
}

init();
