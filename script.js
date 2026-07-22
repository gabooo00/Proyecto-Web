// Datos de productos - Licores Colombianos y Premium
const products = [
  // Whiskies
  {id:1, name:"Whisky Don Julio", category:"whisky", price:125000, img:"https://via.placeholder.com/200x180?text=Don+Julio", sales: 180, rating: 4.9, featured:true},
  {id:2, name:"Johnie Walker Red Label", category:"whisky", price:95000, img:"https://via.placeholder.com/200x180?text=Johnie+Walker", sales: 165, rating: 4.8, featured:true},
  {id:3, name:"Buchanan's Deluxe", category:"whisky", price:110000, img:"https://via.placeholder.com/200x180?text=Buchanans", sales: 142, rating: 4.7, featured:false},
  {id:4, name:"Jack Daniel's Old No. 7", category:"whisky", price:130000, img:"https://via.placeholder.com/200x180?text=Jack+Daniels", sales: 158, rating: 4.8, featured:false},
  {id:5, name:"Chivas Regal 12 Años", category:"whisky", price:140000, img:"https://via.placeholder.com/200x180?text=Chivas+Regal", sales: 132, rating: 4.7, featured:false},

  // Vinos
  {id:6, name:"Vino Tinto Reserva", category:"vino", price:45000, img:"https://via.placeholder.com/200x180?text=Vino+Tinto", sales: 140, rating: 4.7, featured:true},
  {id:7, name:"Vino Blanco Crianza", category:"vino", price:42000, img:"https://via.placeholder.com/200x180?text=Vino+Blanco", sales: 125, rating: 4.6, featured:false},
  {id:8, name:"Vino Espumante Brut", category:"vino", price:55000, img:"https://via.placeholder.com/200x180?text=Champagne", sales: 98, rating: 4.8, featured:false},
  {id:9, name:"Vino Malbec Argentino", category:"vino", price:50000, img:"https://via.placeholder.com/200x180?text=Malbec", sales: 87, rating: 4.5, featured:false},
  {id:10, name:"Vino Cabernet Sauvignon", category:"vino", price:48000, img:"https://via.placeholder.com/200x180?text=Cabernet", sales: 92, rating: 4.6, featured:false},

  // Cervezas
  {id:11, name:"Cerveza Corona", category:"cerveza", price:8000, img:"https://via.placeholder.com/200x180?text=Corona", sales: 210, rating: 4.8, featured:true},
  {id:12, name:"Cerveza Aguila Premium", category:"cerveza", price:6500, img:"https://via.placeholder.com/200x180?text=Aguila", sales: 195, rating: 4.6, featured:false},
  {id:13, name:"Cerveza Pilsen", category:"cerveza", price:5500, img:"https://via.placeholder.com/200x180?text=Pilsen", sales: 202, rating: 4.5, featured:false},
  {id:14, name:"Cerveza Costeña", category:"cerveza", price:6000, img:"https://via.placeholder.com/200x180?text=Costena", sales: 178, rating: 4.4, featured:false},
  {id:15, name:"Cerveza Stella Artois", category:"cerveza", price:9500, img:"https://via.placeholder.com/200x180?text=Stella", sales: 145, rating: 4.7, featured:false},

  // Rones
  {id:16, name:"Ron Medellín", category:"ron", price:55000, img:"https://via.placeholder.com/200x180?text=Ron+Medellin", sales: 110, rating: 4.7, featured:false},
  {id:17, name:"Ron Viejo de Caldas", category:"ron", price:60000, img:"https://via.placeholder.com/200x180?text=Ron+Viejo", sales: 95, rating: 4.6, featured:true},
  {id:18, name:"Ron Abuelo Añejo", category:"ron", price:65000, img:"https://via.placeholder.com/200x180?text=Ron+Abuelo", sales: 87, rating: 4.7, featured:false},
  {id:19, name:"Ron Barrilero", category:"ron", price:48000, img:"https://via.placeholder.com/200x180?text=Barrilero", sales: 102, rating: 4.5, featured:false},
  {id:20, name:"Ron Santa Teresa", category:"ron", price:70000, img:"https://via.placeholder.com/200x180?text=Santa+Teresa", sales: 78, rating: 4.8, featured:false},

  // Aguardientes
  {id:21, name:"Aguardiente Néctar", category:"aguardiente", price:35000, img:"https://via.placeholder.com/200x180?text=Nectar", sales: 168, rating: 4.6, featured:false},
  {id:22, name:"Aguardiente Amarillo", category:"aguardiente", price:45000, img:"https://via.placeholder.com/200x180?text=Amarillo", sales: 80, rating: 4.5, featured:false},
  {id:23, name:"Aguardiente Blanco Colombiano", category:"aguardiente", price:32000, img:"https://via.placeholder.com/200x180?text=Blanco", sales: 155, rating: 4.4, featured:false},
  {id:24, name:"Aguardiente Premium Antioquia", category:"aguardiente", price:50000, img:"https://via.placeholder.com/200x180?text=Premium", sales: 75, rating: 4.7, featured:false},
  {id:25, name:"Aguardiente Añejo 8 Años", category:"aguardiente", price:55000, img:"https://via.placeholder.com/200x180?text=Anejo", sales: 68, rating: 4.8, featured:false},
];

let cart = JSON.parse(localStorage.getItem("cart") || "[]");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function toggleHomepageSections(showHome) {
  const heroSection = document.querySelector(".hero-section");
  const promoSection = document.querySelector(".promo-section");
  const featuredSection = document.getElementById("featuredSection");
  const catalogSection = document.getElementById("catalogSection");

  if (heroSection) heroSection.style.display = showHome ? "grid" : "none";
  if (promoSection) promoSection.style.display = showHome ? "block" : "none";
  if (featuredSection) featuredSection.style.display = showHome ? "block" : "none";
  if (catalogSection) catalogSection.classList.toggle("catalog-section-full", showHome);
}

function renderProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = '<p class="empty-state">Producto no encontrado</p>';
    return;
  }

  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="product-price">$${p.price}</p>
        <div class="product-meta">
          <span>⭐ ${p.rating}</span>
          <span>Ventas: ${p.sales}</span>
        </div>
        <label class="quantity-control">
          Cantidad:
          <input type="number" min="1" value="1" id="qty-${p.id}">
        </label>
        <button onclick="addToCart(${p.id})">Agregar al carrito</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderFeaturedProducts() {
  const container = document.getElementById("featuredProducts");
  const featured = [...products]
    .filter(p => p.featured)
    .sort((a, b) => (b.sales + b.rating * 20) - (a.sales + a.rating * 20));

  container.innerHTML = "";
  featured.forEach(p => {
    const card = document.createElement("div");
    card.className = "featured-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="product-price">$${p.price}</p>
        <p class="product-meta">⭐ ${p.rating} · ${p.sales} ventas</p>
        <label class="quantity-control">
          Cantidad:
          <input type="number" min="1" value="1" id="featured-qty-${p.id}">
        </label>
        <button onclick="addToCart(${p.id})">Agregar al carrito</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderCartPreview() {
  const cartItems = document.getElementById("cartItems");
  const checkoutButton = document.getElementById("checkoutButton");

  document.getElementById("cartToggle").textContent = `🛒 Carrito (${getCartCount()})`;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Tu carrito está vacío.</p>";
    checkoutButton.style.display = "none";
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map(item => {
    total += item.price * item.quantity;
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <span>${item.name}</span>
          <div class="quantity-adjuster">
            <button class="qty-btn" type="button" onclick="event.stopPropagation(); changeQuantity(${item.id}, -1);">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" type="button" onclick="event.stopPropagation(); changeQuantity(${item.id}, 1);">+</button>
          </div>
        </div>
        <div class="cart-actions">
          <strong>$${item.price * item.quantity}</strong>
          <button class="remove-item-btn" type="button" onclick="event.stopPropagation(); removeFromCart(${item.id});">Eliminar</button>
        </div>
      </div>
    `;
  }).join("") + `<div class="cart-total"><strong>Total:</strong><strong>$${total}</strong></div>`;

  checkoutButton.style.display = "inline-block";
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const input = document.getElementById(`qty-${id}`) || document.getElementById(`featured-qty-${id}`);
  const quantity = parseInt(input?.value || "1", 10);

  if (Number.isNaN(quantity) || quantity < 1) {
    return;
  }

  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  saveCart();
  renderCartPreview();
}

function renderProductPreview(product, anchorElement = null) {
  const previewContainer = document.getElementById("productPreview");

  if (!product) {
    previewContainer.innerHTML = "";
    previewContainer.classList.remove("show");
    return;
  }

  previewContainer.innerHTML = `
    <img src="${product.img}" alt="${product.name}">
    <div>
      <h4>${product.name}</h4>
      <p>${product.category}</p>
      <p><strong>$${product.price}</strong></p>
    </div>
  `;
  previewContainer.classList.add("show");

  if (anchorElement && previewContainer.parentElement) {
    const rect = anchorElement.getBoundingClientRect();
    const parentRect = previewContainer.parentElement.getBoundingClientRect();
    const left = Math.min(Math.max(rect.left - parentRect.left, 0), parentRect.width - previewContainer.offsetWidth);
    previewContainer.style.left = `${left}px`;
    previewContainer.style.top = `${rect.height + 8}px`;
  }
}

function renderSearchSuggestions(term) {
  const suggestionsContainer = document.getElementById("searchSuggestions");
  const normalizedTerm = term.trim().toLowerCase();

  if (!normalizedTerm) {
    suggestionsContainer.innerHTML = "";
    suggestionsContainer.classList.remove("show");
    return;
  }

  const matches = products
    .filter(product => product.name.toLowerCase().includes(normalizedTerm))
    .slice(0, 6);

  if (matches.length === 0) {
    suggestionsContainer.innerHTML = "";
    suggestionsContainer.classList.remove("show");
    return;
  }

  suggestionsContainer.innerHTML = matches.map(product => `
    <button type="button" class="suggestion-item" data-product-id="${product.id}">
      <span>${product.name}</span>
      <small>${product.category}</small>
    </button>
  `).join("");

  suggestionsContainer.classList.add("show");
}

function applySearch(term) {
  const normalizedTerm = term.trim().toLowerCase();
  const filtered = products.filter(product => product.name.toLowerCase().includes(normalizedTerm));
  renderProducts(filtered);

  const shouldShowHome = normalizedTerm.length === 0;
  toggleHomepageSections(shouldShowHome);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCartPreview();
}

function changeQuantity(id, delta) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity < 1) {
    removeFromCart(id);
    return;
  }

  saveCart();
  renderCartPreview();
}

// Event listeners
document.getElementById("searchBar").addEventListener("input", e => {
  const term = e.target.value;
  renderProductPreview(null);
  renderSearchSuggestions(term);
  applySearch(term);
});

document.getElementById("searchSuggestions").addEventListener("mouseover", e => {
  const suggestionButton = e.target.closest(".suggestion-item");
  if (!suggestionButton) return;

  const productId = Number(suggestionButton.dataset.productId);
  const selectedProduct = products.find(product => product.id === productId);
  if (selectedProduct) {
    renderProductPreview(selectedProduct, suggestionButton);
  }
});

document.getElementById("searchSuggestions").addEventListener("mouseleave", () => {
  renderProductPreview(null);
});

document.getElementById("searchSuggestions").addEventListener("mousemove", e => {
  const suggestionButton = e.target.closest(".suggestion-item");
  if (!suggestionButton) return;

  const productId = Number(suggestionButton.dataset.productId);
  const selectedProduct = products.find(product => product.id === productId);
  if (selectedProduct) {
    renderProductPreview(selectedProduct, suggestionButton);
  }
});

document.getElementById("searchSuggestions").addEventListener("click", e => {
  const suggestionButton = e.target.closest(".suggestion-item");
  if (!suggestionButton) return;

  const productId = Number(suggestionButton.dataset.productId);
  const selectedProduct = products.find(product => product.id === productId);
  if (!selectedProduct) return;

  document.getElementById("searchBar").value = selectedProduct.name;
  renderSearchSuggestions(selectedProduct.name);
  renderProductPreview(selectedProduct, suggestionButton);
  applySearch(selectedProduct.name);
  document.getElementById("searchSuggestions").classList.remove("show");

  const catalogSection = document.getElementById("catalogSection");
  if (catalogSection) {
    catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

document.getElementById("filterCategory").addEventListener("change", e => {
  const category = e.target.value;
  const filtered = category === "all" ? products : products.filter(p => p.category === category);
  renderProducts(filtered);
  toggleHomepageSections(category === "all");

  const catalogSection = document.getElementById("catalogSection");
  if (catalogSection) {
    catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  sessionStorage.setItem("checkoutCart", JSON.stringify(cart));
  window.location.href = "payment.html";
});

document.getElementById("cartToggle").addEventListener("click", (event) => {
  event.stopPropagation();
  document.getElementById("cartWrapper").classList.toggle("open");
});

document.addEventListener("click", (event) => {
  const cartWrapper = document.getElementById("cartWrapper");
  const searchWrapper = document.querySelector(".search-wrapper");

  if (!cartWrapper.contains(event.target)) {
    cartWrapper.classList.remove("open");
  }

  if (!searchWrapper?.contains(event.target)) {
    document.getElementById("searchSuggestions").classList.remove("show");
    document.getElementById("productPreview").classList.remove("show");
  }
});

// Botón "Ver Catálogo" de la portada
document.addEventListener('DOMContentLoaded', function() {
  const viewCatalogBtn = document.getElementById('viewCatalogBtn');
  if (viewCatalogBtn) {
    viewCatalogBtn.addEventListener('click', function() {
      const catalogSection = document.getElementById('catalogSection');
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Efecto de desplazamiento suave para el indicador de scroll
  const scrollIndicator = document.querySelector('.scroll-arrow');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
      window.scrollBy({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    });
    scrollIndicator.style.cursor = 'pointer';
  }

  // Agregar evento de scroll para ocultar el indicador
  window.addEventListener('scroll', function() {
    if (scrollIndicator && window.scrollY > 100) {
      scrollIndicator.parentElement.style.opacity = '0';
      scrollIndicator.parentElement.style.pointerEvents = 'none';
    } else if (scrollIndicator) {
      scrollIndicator.parentElement.style.opacity = '1';
      scrollIndicator.parentElement.style.pointerEvents = 'auto';
    }
  });

  // Animación de carga inicial de la portada
  const coverText = document.querySelector('.cover-text');
  const bottlesArea = document.querySelector('.bottles-area');
  
  if (coverText) {
    coverText.style.animation = 'slideInLeft 1s ease-out forwards';
    coverText.style.opacity = '0';
  }
  
  if (bottlesArea) {
    bottlesArea.style.animation = 'slideInRight 1s ease-out forwards';
    bottlesArea.style.opacity = '0';
  }

  // Efecto parallax al scroll
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const decoration = document.querySelector('.background-decoration');
    
    if (decoration) {
      decoration.style.transform = 'translateY(' + scrolled * 0.5 + 'px)';
    }
  });
});

// Inicializar
renderFeaturedProducts();
renderProducts(products);
renderCartPreview();
toggleHomepageSections(true);
