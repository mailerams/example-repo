// E-commerce cart using localStorage, sessionStorage, cookies and cache

var products = [
  { id: 1, name: "Headphones", price: 349.99, image: "images/headphones.jpg" },
  { id: 2, name: "Coffee Mug", price: 89.5, image: "images/mug.jpg" },
  { id: 3, name: "Backpack", price: 599.99, image: "images/backpack.jpg" }
];

let cart = [];
let cartCount = 0;

let productList = document.getElementById("productList");
let cartList = document.getElementById("cartList");
let totalText = document.getElementById("total");
let shippingInfo = document.getElementById("shippingInfo");
let greeting = document.getElementById("greeting");
let fontSelect = document.getElementById("fontSelect");
let currencySelect = document.getElementById("currencySelect");
let shippingSelect = document.getElementById("shippingSelect");
let usernameInput = document.getElementById("username")

// ---------- cookies ----------

function setCookie(name, value, days) {
  let date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = name + "=" + encodeURIComponent(value) + "; expires=" + date.toUTCString() + "; path=/";
}

function getCookie(name) {
  let cookies = document.cookie.split("; ");
  for (let i = 0; i < cookies.length; i++) {
    let parts = cookies[i].split("=");
    if (parts[0] == name) {
      return decodeURIComponent(parts[1]);
    }
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
}

// ---------- products ----------

function displayProducts() {
  productList.innerHTML = "";
  let currency = currencySelect.value;

  for (let i = 0; i < products.length; i++) {
    let product = document.createElement("div");
    product.className = "product";

    product.innerHTML =
      '<img src="' + products[i].image + '" alt="' + products[i].name + '">' +
      "<div><strong>" + products[i].name + "</strong><br>" + currency + products[i].price + "</div>";

    let button = document.createElement("button");
    button.textContent = "Add to cart";
    button.addEventListener("click", function () {
      addToCart(products[i]);
    });

    product.appendChild(button);
    productList.appendChild(product);
  }
}

// ---------- cart (localStorage) ----------

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  let savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
}

function addToCart(product) {
  // if its already in the cart just add 1 to the quantity
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id == product.id) {
      cart[i].quantity++;
      saveCart();
      displayCart();
      return;
    }
  }

  cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
  saveCart();
  displayCart();
}

function removeFromCart(index) {
  cart[index].quantity--;

  if (cart[index].quantity == 0) {
    cart.splice(index, 1);
  }

  saveCart();
  displayCart();
}

function displayCart() {
  cartList.innerHTML = "";
  let currency = currencySelect.value;

  if (cart.length == 0) {
    cartList.innerHTML = "<li>Your cart is empty.</li>";
  }

  for (let i = 0; i < cart.length; i++) {
    let item = document.createElement("li");
    item.textContent = cart[i].name + " x " + cart[i].quantity;

    let removeButton = document.createElement("button");
    removeButton.className = "remove";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", function () {
      removeFromCart(i);
    });

    item.appendChild(removeButton);
    cartList.appendChild(item);
  }

  updateTotal();
}

function updateTotal() {
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].quantity;
  }
  totalText.textContent = "Total: " + currencySelect.value + total.toFixed(2);
    shippingInfo.textContent = "Shiping method: " + shippingSelect.value;
}

function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  displayCart();
}

// ---------- font (sessionStorage) ----------

function applyFont(font) {
  document.body.style.fontFamily = font;
  fontSelect.value = font;
}

fontSelect.addEventListener("change", function () {
  sessionStorage.setItem("font", fontSelect.value);
  applyFont(fontSelect.value);
});

// ---------- login and preferences (cookies) ----------

function greetUser() {
  let name = getCookie("username");
  if (name) {
    greeting.textContent = "Welcome back, " + name + "!";
  } else {
    greeting.textContent = "Welcome, guest!";
  }
}

document.getElementById("loginButton").addEventListener("click", function () {
  let name = usernameInput.value;
  if (name == "") {
    alert("Please enter you name first");
    return;
  }
  setCookie("username", name, 30);
  usernameInput.value = "";
  greetUser();
});

currencySelect.addEventListener("change", function () {
  setCookie("currency", currencySelect.value, 30);
  displayProducts();
  displayCart();
});

shippingSelect.addEventListener("change", function () {
  setCookie("shipping", shippingSelect.value, 30);
  updateTotal();
});

document.getElementById("resetButton").addEventListener("click", function () {
  deleteCookie("username");
  deleteCookie("currency");
  deleteCookie("shipping");
  sessionStorage.removeItem("font");

  currencySelect.value = "R";
  shippingSelect.value = "Standard";
  applyFont("Arial");
  greetUser();
  displayProducts();
  displayCart();
});

document.getElementById("clearButton").addEventListener("click", clearCart);

// ---------- cache ----------

function setupCache() {
  let cacheMessage = document.getElementById("cacheMessage");

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");

    if (navigator.serviceWorker.controller) {
      cacheMessage.textContent = "Using cached product images and styles for faster loading.";
    } else {
      cacheMessage.textContent = "Saving images and styles to the cache for your next visit.";
    }
  } else {
    cacheMessage.textContent = "Caching is not supported in this browser.";
  }
}

// ---------- page load ----------

function loadPage() {
  let savedFont = sessionStorage.getItem("font");
  if (savedFont) {
    applyFont(savedFont);
  }

  let savedCurrency = getCookie("currency");
  if (savedCurrency) {
    currencySelect.value = savedCurrency;
  }

  let savedShipping = getCookie("shipping");
  if (savedShipping) {
    shippingSelect.value = savedShipping;
  }

  greetUser();
  loadCart();
  displayProducts();
  displayCart();
  setupCache();
}

loadPage();
