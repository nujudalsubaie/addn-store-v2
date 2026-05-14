// ===== Product Data =====
let products = [
    { "id": 1, "name": "Wireless Headphones", "category": "Electronics", "price": 59.99,  "image": "data/1.jpg" },
    { "id": 2, "name": "Running Shoes",       "category": "Footwear",    "price": 79.99,  "image": "data/2.jpg" },
    { "id": 3, "name": "Coffee Maker",        "category": "Kitchen",     "price": 44.99,  "image": "data/3.jpg" },
    { "id": 4, "name": "Backpack",            "category": "Bags",        "price": 34.99,  "image": "data/4.jpg" },
    { "id": 5, "name": "Sunglasses",          "category": "Accessories", "price": 24.99,  "image": "data/5.jpg" },
    { "id": 6, "name": "Yoga Mat",            "category": "Sports",      "price": 19.99,  "image": "data/6.jpg" },
    { "id": 7, "name": "Smart Watch",         "category": "Electronics", "price": 129.99, "image": "data/7.jpg" },
    { "id": 8, "name": "Desk Lamp",           "category": "Home",        "price": 29.99,  "image": "data/8.jpg" }
];

async function loadProducts() {
    // Products are defined above; nothing to fetch.
}

// ===== SPA Router =====
const routes = ["home", "shop", "cart", "about", "contact"];

async function navigate(page) {
    if (!routes.includes(page)) page = "home";

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === page);
    });

    document.querySelectorAll(".page").forEach(el => el.classList.remove("active-page"));
    const target = document.getElementById("page-" + page);
    if (target) target.classList.add("active-page");

    history.replaceState(null, "", "#" + page);

    if (page === "home") renderFeatured();
    if (page === "shop") renderProducts(products, "shop-products");
    if (page === "cart") renderCart();
}

window.addEventListener("hashchange", () => {
    const page = location.hash.replace("#", "") || "home";
    navigate(page);
});

// ===== Cart (localStorage) =====
function getCart() {
    return JSON.parse(localStorage.getItem("addn_cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("addn_cart", JSON.stringify(cart));
    updateCartCount();
}

function addToCart(productId) {
    const cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        cart.push({ ...product, qty: 1 });
    }
    saveCart(cart);
    showToast("Item added to cart!");
}

function removeFromCart(productId) {
    let cart = getCart().filter(item => item.id !== productId);
    saveCart(cart);
    renderCart();
}

function changeQty(productId, delta) {
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
        return;
    }
    saveCart(cart);
    renderCart();
}

function updateCartCount() {
    const countEl = document.getElementById("cart-count");
    if (!countEl) return;
    const total = getCart().reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = total;
}

// ===== Render Product Cards =====
function renderProducts(list, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = '<p class="empty-msg">No products found.</p>';
        return;
    }

    container.innerHTML = list.map(p => `
        <div class="product-card">
            <img src="${p.image || ''}" alt="${p.name}" onerror="this.style.display='none'">
            <span class="product-category">${p.category}</span>
            <h3 class="product-name">${p.name}</h3>
            <p class="product-price">$${p.price.toFixed(2)}</p>
            <button class="btn btn-small" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join("");
}

function renderFeatured() {
    const featured = products.slice(0, 3);
    renderProducts(featured, "featured-products");
}

// ===== Render Cart =====
function renderCart() {
    const list = document.getElementById("cart-list");
    const emptyMsg = document.getElementById("empty-cart-msg");
    const summaryEl = document.getElementById("cart-summary-box");
    if (!list) return;

    const cart = getCart();

    if (cart.length === 0) {
        list.innerHTML = "";
        if (emptyMsg) emptyMsg.style.display = "block";
        if (summaryEl) summaryEl.style.display = "none";
        return;
    }

    if (emptyMsg) emptyMsg.style.display = "none";
    if (summaryEl) summaryEl.style.display = "block";

    list.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image || ''}" alt="${item.name}" onerror="this.style.display='none'">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>$${item.price.toFixed(2)}</p>
            </div>
            <div class="qty-control">
                <button onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${item.id}, +1)">+</button>
            </div>
            <button class="btn btn-small btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join("");

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + shipping;

    const el = id => document.getElementById(id);
    if (el("subtotal")) el("subtotal").textContent = "$" + subtotal.toFixed(2);
    if (el("shipping")) el("shipping").textContent = "$" + shipping.toFixed(2);
    if (el("total"))    el("total").textContent    = "$" + total.toFixed(2);
}

// ===== Shop Filters =====
function applyFilters() {
    const query    = document.getElementById("search-input")?.value.toLowerCase() || "";
    const category = document.getElementById("category-filter")?.value || "all";

    const filtered = products.filter(p => {
        const matchesSearch   = p.name.toLowerCase().includes(query);
        const matchesCategory = category === "all" || p.category === category;
        return matchesSearch && matchesCategory;
    });

    renderProducts(filtered, "shop-products");
}

// ===== Contact Form =====
function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const name    = document.getElementById("name");
        const email   = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        toggleError("name-error",    name.value.trim() === "");
        toggleError("email-error",   !emailPattern.test(email.value.trim()));
        toggleError("subject-error", subject.value === "");
        toggleError("message-error", message.value.trim() === "");

        const valid = name.value.trim() && emailPattern.test(email.value.trim()) &&
                      subject.value && message.value.trim();

        if (valid) {
            showToast("Message sent! We will reply soon.");
            this.reset();
        }
    });
}

function toggleError(id, show) {
    const el = document.getElementById(id);
    if (el) el.style.display = show ? "block" : "none";
}

// ===== Checkout =====
function checkout() {
    localStorage.removeItem("addn_cart");
    updateCartCount();
    showToast("Order placed! Thank you.");
    setTimeout(() => renderCart(), 500);
}

// ===== Toast =====
function showToast(message) {
    let toast = document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

// ===== Mobile Nav Toggle =====
function initMobileNav() {
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.querySelector(".nav-menu");
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("open");
        });
    }
}

// ===== Bootstrap App =====
async function initApp() {
    await loadProducts();
    initMobileNav();
    initContactForm();

    document.querySelectorAll(".nav-link[data-page]").forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            document.querySelector(".nav-menu")?.classList.remove("open");
            navigate(link.dataset.page);
        });
    });

    document.getElementById("search-input")?.addEventListener("input", applyFilters);
    document.getElementById("category-filter")?.addEventListener("change", applyFilters);

    const page = location.hash.replace("#", "") || "home";
    navigate(page);

    updateCartCount();
}

document.addEventListener("DOMContentLoaded", initApp);
