// ─── CONSTANTS & DATA ────────────────────────────────────────────────────────

const RAZORPAY_KEY_ID = "rzp_test_REPLACE_WITH_YOUR_KEY"; // Simulates key

const BRAND = {
  name: "NOIR",
  tagline: "Wear the Dark. Own the Light.",
  email: "hello@noirstore.in",
  phone: "+91 98765 43210",
  address: "12 Fashion District, Bandra West, Mumbai 400050",
};

const COLORS = {
  bg: "#0a0a0a",
  surface: "#111111",
  surfaceAlt: "#1a1a1a",
  border: "#2a2a2a",
  accent: "#c8a96e",
  accentLight: "#e2c98a",
  text: "#f0ede8",
  textMuted: "#888880",
  textFaint: "#444440",
  white: "#ffffff",
  danger: "#e05252",
  success: "#52c07a",
};

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const PRODUCTS = [
  {
    id: "p001",
    name: "Obsidian Oversized Tee",
    price: 2199,
    originalPrice: 3499,
    category: "T-Shirts",
    tags: ["new", "bestseller"],
    colors: ["#1a1a1a", "#2d2d2d", "#8b7355"],
    colorNames: ["Void Black", "Charcoal", "Desert Sand"],
    sizes: SIZES,
    stock: 45,
    rating: 4.8,
    reviews: 312,
    description:
      "Ultra-premium heavyweight 320 GSM cotton. Dropped shoulders, raw-hem finish, and an oversized silhouette that commands attention. Garment-washed for that lived-in luxury feel.",
    details: ["320 GSM heavyweight cotton", "Oversized drop-shoulder fit", "Garment washed", "Raw hem detail", "Double-stitched seams"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=90",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=90",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=90",
    ],
    featured: true,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: "p002",
    name: "Phantom Cargo Pants",
    price: 4599,
    originalPrice: 6999,
    category: "Pants",
    tags: ["new"],
    colors: ["#1a1a1a", "#3d3830", "#4a4a4a"],
    colorNames: ["Jet Black", "Earth Khaki", "Storm Grey"],
    sizes: SIZES,
    stock: 28,
    rating: 4.9,
    reviews: 187,
    description:
      "Tactical meets luxury. Ripstop nylon blend cargo pants with 8 functional pockets. Adjustable ankle cuffs and a relaxed taper that looks effortless.",
    details: ["Ripstop nylon blend", "8 functional pockets", "Adjustable ankle cuffs", "Relaxed tapered fit", "YKK zippers throughout"],
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=90",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=90",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=90",
    ],
    featured: true,
    newArrival: true,
    bestSeller: false,
  },
  {
    id: "p003",
    name: "Eclipse Bomber Jacket",
    price: 7999,
    originalPrice: 12000,
    category: "Jackets",
    tags: ["featured"],
    colors: ["#0d0d0d", "#1c1c2e", "#2c1810"],
    colorNames: ["Pitch Black", "Midnight Navy", "Cognac"],
    sizes: SIZES,
    stock: 15,
    rating: 5.0,
    reviews: 94,
    description:
      "The statement piece. Ma-1 inspired bomber with ribbed cuffs and collar, concealed zip pockets, and a satin interior that whispers luxury on the skin.",
    details: ["Satin bomber shell", "Ribbed cuffs & collar", "Concealed zip pockets", "Satin interior lining", "Oversized fit"],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=90",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&q=90",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=90",
    ],
    featured: true,
    newArrival: true,
    bestSeller: true,
  },
  {
    id: "p004",
    name: "Void Knit Hoodie",
    price: 3799,
    originalPrice: 5500,
    category: "Hoodies",
    tags: ["bestseller"],
    colors: ["#111111", "#1a1a2e", "#2d1b1b"],
    colorNames: ["Obsidian", "Deep Navy", "Burgundy"],
    sizes: SIZES,
    stock: 62,
    rating: 4.7,
    reviews: 428,
    description:
      "400 GSM French terry cotton blend. Kangaroo pocket, reinforced drawcords with metal aglets, and a relaxed boxy fit with dropped shoulders.",
    details: ["400 GSM French terry", "Metal aglet drawcords", "Kangaroo pocket", "Boxy oversized fit", "Ribbed cuffs & hem"],
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=90",
      "https://images.unsplash.com/photo-1508427953056-b00b30a3e824?w=800&q=90",
      "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800&q=90",
    ],
    featured: false,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: "p005",
    name: "Silhouette Wide-Leg Trousers",
    price: 3299,
    originalPrice: 4799,
    category: "Pants",
    tags: ["new"],
    colors: ["#1a1a1a", "#c8bfb0", "#6b6b6b"],
    colorNames: ["Noir", "Cream", "Slate"],
    sizes: SIZES,
    stock: 33,
    rating: 4.6,
    reviews: 156,
    description:
      "Fluid wide-leg trousers in a polished ponte fabric. High-rise waistband, pressed creases, and a drape that moves like water.",
    details: ["Ponte fabric blend", "High-rise waistband", "Pressed crease detail", "Wide leg silhouette", "Invisible side zipper"],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=90",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=90",
      "https://images.unsplash.com/photo-1512327536842-5aa37d1ba3e3?w=800&q=90",
    ],
    featured: false,
    newArrival: true,
    bestSeller: false,
  },
  {
    id: "p006",
    name: "Dusk Longline Shirt",
    price: 2799,
    originalPrice: 3999,
    category: "Shirts",
    tags: ["new", "featured"],
    colors: ["#1a1a1a", "#f5f0e8", "#5c4a3a"],
    colorNames: ["Black", "Off-White", "Mocha"],
    sizes: SIZES,
    stock: 54,
    rating: 4.8,
    reviews: 203,
    description:
      "Linen-cotton blend longline shirt with a curved hem and camp collar. Breathable, versatile, and elevated enough for any occasion.",
    details: ["Linen-cotton blend", "Camp collar", "Curved hem", "Longline silhouette", "Coconut shell buttons"],
    images: [
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=90",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=90",
      "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=800&q=90",
    ],
    featured: true,
    newArrival: true,
    bestSeller: false,
  },
  {
    id: "p007",
    name: "Arc Track Pants",
    price: 2899,
    originalPrice: 4299,
    category: "Pants",
    tags: ["bestseller"],
    colors: ["#1a1a1a", "#2c2c2c", "#1a1a2e"],
    colorNames: ["Black", "Graphite", "Navy"],
    sizes: SIZES,
    stock: 78,
    rating: 4.7,
    reviews: 367,
    description:
      "Technical track pants with a tapered fit. Side stripe detail, elastic waistband with drawstring, and deep hand pockets.",
    details: ["Recycled polyester blend", "Tapered fit", "Elastic drawstring waist", "Side stripe detail", "Deep hand pockets"],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=90",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=90",
      "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=800&q=90",
    ],
    featured: false,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: "p008",
    name: "Meridian Coach Jacket",
    price: 5499,
    originalPrice: 7999,
    category: "Jackets",
    tags: ["new"],
    colors: ["#1a1a1a", "#1c2a1c", "#1c1c1c"],
    colorNames: ["Black", "Forest", "Charcoal"],
    sizes: SIZES,
    stock: 22,
    rating: 4.9,
    reviews: 121,
    description:
      "Lightweight coach jacket in a windproof nylon. Snap-button front, contrast stitching, and a relaxed fit over any outfit.",
    details: ["Windproof nylon shell", "Snap-button front", "Contrast stitching", "Mesh lining", "Relaxed fit"],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=90",
      "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800&q=90",
      "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?w=800&q=90",
    ],
    featured: false,
    newArrival: true,
    bestSeller: false,
  },
];

const TESTIMONIALS = [
  { id: 1, name: "Arjun M.", location: "Mumbai", rating: 5, text: "The quality is insane for the price. The Obsidian Tee has become my go-to. Packaging was premium, delivery was fast. NOIR is the real deal.", avatar: "AM" },
  { id: 2, name: "Priya K.", location: "Delhi", rating: 5, text: "Finally a brand that understands what premium streetwear means in India. The Phantom Cargos fit perfectly and the fabric is chef's kiss.", avatar: "PK" },
  { id: 3, name: "Rohan S.", location: "Bangalore", rating: 5, text: "Bought the Eclipse Bomber as a gift for myself. Worth every rupee. The satin interior, the weight of the fabric—this is luxury without the absurd price tag.", avatar: "RS" },
  { id: 4, name: "Meera T.", location: "Hyderabad", rating: 5, text: "The Void Hoodie is the coziest thing I own. I've washed it 20 times and it still looks and feels brand new. The GSM is no joke.", avatar: "MT" },
];

const STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", 
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", 
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", 
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", 
  "West Bengal", "Delhi", "Jammu & Kashmir", "Ladakh", "Chandigarh", "Puducherry"
];

// ─── STATE MANAGEMENT ────────────────────────────────────────────────────────

const state = {
  page: "home",
  pageParams: {},
  cart: [],
  orders: [],
  wishlist: [],
  cartOpen: false,
  notification: null,
  lastOrder: null
};

// Initialize App State
function initApp() {
  // Load LocalStorage
  try { state.cart = JSON.parse(localStorage.getItem("noir_cart") || "[]"); } catch { state.cart = []; }
  try { state.orders = JSON.parse(localStorage.getItem("noir_orders") || "[]"); } catch { state.orders = []; }
  try { state.wishlist = JSON.parse(localStorage.getItem("noir_wishlist") || "[]"); } catch { state.wishlist = []; }

  // Init Global Event Handlers
  setupNavbarListeners();
  setupGlobalDrawerListeners();
  
  // Scrolled Navbar Effect
  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });

  // Update dynamic elements once at launch
  updateCartBadge();

  // Initial Navigate
  navigate("home");
}

// Persist States
function saveCart() {
  localStorage.setItem("noir_cart", JSON.stringify(state.cart));
  updateCartBadge();
  if (state.cartOpen) renderCartDrawer();
}
function saveWishlist() {
  localStorage.setItem("noir_wishlist", JSON.stringify(state.wishlist));
}
function saveOrders() {
  localStorage.setItem("noir_orders", JSON.stringify(state.orders));
}

// ─── UTILITIES & HELPER FUNCTIONS ────────────────────────────────────────────

function showNotification(msg, type = "success") {
  const toast = document.getElementById("notification-toast");
  toast.className = `notification-toast notification-${type}`;
  
  // Icon
  const checkIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
  const xIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
  
  toast.innerHTML = `${type === "success" ? checkIcon : xIcon} <span>${msg}</span>`;
  toast.style.display = "flex";
  
  if (state.notificationTimeout) clearTimeout(state.notificationTimeout);
  
  state.notificationTimeout = setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  if (count > 0) {
    badge.innerText = count;
    badge.style.display = "flex";
  } else {
    badge.style.display = "none";
  }
}

// ─── GLOBAL EVENT LISTENERS ──────────────────────────────────────────────────

function setupNavbarListeners() {
  // Brand Logo Click
  document.getElementById("nav-logo").addEventListener("click", () => navigate("home"));
  document.getElementById("mobile-logo").addEventListener("click", () => {
    navigate("home");
    toggleMobileMenu(false);
  });

  // Desktop Links
  document.querySelectorAll(".nav-links .nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      const page = e.target.getAttribute("data-page");
      navigate(page);
    });
  });

  // Mobile Links
  document.querySelectorAll(".mobile-menu .mobile-menu-item").forEach(link => {
    link.addEventListener("click", (e) => {
      const page = e.target.getAttribute("data-page");
      navigate(page);
      toggleMobileMenu(false);
    });
  });

  // Triggers
  document.getElementById("search-trigger-btn").addEventListener("click", () => toggleSearch(true));
  document.getElementById("search-close-btn").addEventListener("click", () => toggleSearch(false));
  document.getElementById("search-overlay").addEventListener("click", () => toggleSearch(false));
  document.getElementById("search-form").addEventListener("click", (e) => e.stopPropagation());
  
  document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const query = document.getElementById("search-query-input").value.trim();
    if (query) {
      navigate("shop", { search: query });
      toggleSearch(false);
      document.getElementById("search-query-input").value = "";
    }
  });

  // Mobile Menu Triggers
  document.getElementById("mobile-menu-trigger-btn").addEventListener("click", () => toggleMobileMenu(true));
  document.getElementById("mobile-menu-close-btn").addEventListener("click", () => toggleMobileMenu(false));

  // Cart Triggers
  document.getElementById("cart-trigger-btn").addEventListener("click", () => toggleCart(true));
  document.getElementById("cart-close-btn").addEventListener("click", () => toggleCart(false));
  document.getElementById("cart-drawer-overlay").addEventListener("click", () => toggleCart(false));

  // Drawer Footer Actions
  document.getElementById("cart-proceed-btn").addEventListener("click", () => {
    navigate("checkout");
    toggleCart(false);
  });
  document.getElementById("cart-view-full-btn").addEventListener("click", () => {
    navigate("cart");
    toggleCart(false);
  });
}

function setupGlobalDrawerListeners() {
  // Global drawers handlers (if needed for resizing, custom overlays)
}

function toggleSearch(open) {
  const overlay = document.getElementById("search-overlay");
  overlay.style.display = open ? "flex" : "none";
  if (open) {
    document.getElementById("search-query-input").focus();
  }
}

function toggleMobileMenu(open) {
  const menu = document.getElementById("mobile-menu");
  menu.style.display = open ? "flex" : "none";
}

function toggleCart(open) {
  state.cartOpen = open;
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-drawer-overlay");
  
  if (open) {
    drawer.style.display = "flex";
    overlay.style.display = "block";
    renderCartDrawer();
  } else {
    drawer.style.display = "none";
    overlay.style.display = "none";
  }
}

// ─── NAVIGATOR & ROUTER ──────────────────────────────────────────────────────

function navigate(page, params = {}) {
  state.page = page;
  state.pageParams = params;

  // Smooth scroll up
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Update navigation visual links active state
  document.querySelectorAll(".nav-links .nav-link").forEach(link => {
    if (link.getAttribute("data-page") === page) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Toggle container blocks
  const containers = document.querySelectorAll(".page-container");
  containers.forEach(container => {
    if (container.id === `page-${page}`) {
      container.style.display = "block";
    } else {
      container.style.display = "none";
    }
  });

  // Footer Display: footer is hidden ONLY on checkout page
  const globalFooter = document.getElementById("global-footer");
  if (page === "checkout") {
    globalFooter.style.display = "none";
  } else {
    globalFooter.style.display = "block";
    renderFooter();
  }

  // Load appropriate renderer
  switch (page) {
    case "home":
      renderHomePage();
      break;
    case "shop":
      renderShopPage();
      break;
    case "product":
      renderProductPage();
      break;
    case "cart":
      renderCartPage();
      break;
    case "checkout":
      renderCheckoutPage();
      break;
    case "success":
      renderSuccessPage();
      break;
    case "about":
      renderAboutPage();
      break;
    case "contact":
      renderContactPage();
      break;
  }
}

// Reusable Star Builder
function getStarsHTML(rating) {
  let stars = "";
  const rounded = Math.round(rating);
  for (let s = 1; s <= 5; s++) {
    const filled = s <= rounded;
    stars += `<svg width="14" height="14" viewBox="0 0 24 24" fill="${filled ? COLORS.accent : "none"}" stroke="${COLORS.accent}" stroke-width="1.5" style="margin-right: 2px;">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>`;
  }
  return stars;
}

// Reusable Product Card HTML Generator
function createProductCardHTML(p, index) {
  const isWishlisted = state.wishlist.includes(p.id);
  const discount = Math.round((1 - p.price / p.originalPrice) * 100);
  
  let tagsHTML = "";
  if (p.tags.includes("new")) {
    tagsHTML += `<span class="tag tag-new">New</span>`;
  }
  if (discount >= 20) {
    tagsHTML += `<span class="tag tag-sale">-${discount}%</span>`;
  }
  if (p.tags.includes("bestseller")) {
    tagsHTML += `<span class="tag tag-hot">Hot</span>`;
  }

  const heartIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
  </svg>`;

  const arrowRight = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;

  return `
    <div class="product-card" onclick="navigate('product', { id: '${p.id}' })" style="animation: fadeUp 0.6s ${index * 0.1}s both;">
      <div class="card-img-container">
        <img class="card-img" src="${p.images[0]}" alt="${p.name}" loading="lazy">
        <div style="position: absolute; top: 12px; left: 12px; display: flex; flex-direction: column; gap: 6px;">
          ${tagsHTML}
        </div>
        <button onclick="event.stopPropagation(); handleToggleWishlist('${p.id}');"
          style="position: absolute; top: 12px; right: 12px; width: 36px; height: 36px;
                 background: rgba(0,0,0,0.6); backdrop-filter: blur(8px); border-radius: 50%;
                 display: flex; align-items: center; justify-content: center;
                 color: ${isWishlisted ? COLORS.accent : COLORS.textMuted}; transition: all 0.2s;">
          ${heartIcon}
        </button>
        <div class="card-overlay">
          <button class="btn-primary" style="width: 100%; justify-content: center; padding: 10px 16px; font-size: 12px;" onclick="event.stopPropagation(); handleQuickAdd('${p.id}')">
            Quick Add to Cart
          </button>
        </div>
      </div>
      <div style="padding: 16px 12px;">
        <p style="font-size: 11px; color: var(--text-muted); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 4px;">${p.category}</p>
        <h3 style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 15px; margin-bottom: 8px; line-height: 1.3;">${p.name}</h3>
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
          <div style="display: flex;">
            ${getStarsHTML(p.rating)}
          </div>
          <span style="font-size: 11px; color: var(--text-muted);">(${p.reviews})</span>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-weight: 700; font-size: 17px; color: var(--accent);">₹${p.price.toLocaleString()}</span>
          <span style="font-size: 13px; color: var(--text-faint); text-decoration: line-through;">₹${p.originalPrice.toLocaleString()}</span>
        </div>
      </div>
    </div>
  `;
}

// ─── CART ACTIONS ────────────────────────────────────────────────────────────

function handleToggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  if (index !== -1) {
    state.wishlist.splice(index, 1);
    showNotification("Removed from wishlist");
  } else {
    state.wishlist.push(productId);
    showNotification("Added to wishlist!");
  }
  saveWishlist();
  
  // Re-render active page to update UI heart colors
  navigate(state.page, state.pageParams);
}

function handleQuickAdd(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (product) {
    const size = "M";
    const color = product.colors[0];
    addToCart(product, size, color, 1);
  }
}

function addToCart(product, size, color, qty = 1) {
  const key = `${product.id}-${size}-${color}`;
  const existing = state.cart.find(i => i.key === key);
  
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size,
      color,
      colorName: product.colorNames[product.colors.indexOf(color)] || color,
      qty
    });
  }
  
  showNotification(`${product.name} added to cart!`);
  saveCart();
}

function removeFromCart(key) {
  state.cart = state.cart.filter(i => i.key !== key);
  saveCart();
  renderCartDrawer();
  if (state.page === "cart") renderCartPage();
}

function updateQty(key, delta) {
  state.cart = state.cart.map(i => {
    if (i.key === key) {
      return { ...i, qty: Math.max(1, i.qty + delta) };
    }
    return i;
  }).filter(i => i.qty > 0);
  
  saveCart();
  renderCartDrawer();
  if (state.page === "cart") renderCartPage();
}

// ─── COMPONENT: CART DRAWER ──────────────────────────────────────────────────

function renderCartDrawer() {
  const itemsContainer = document.getElementById("cart-drawer-items");
  const footerContainer = document.getElementById("cart-drawer-footer");
  const countLabel = document.getElementById("cart-count-label");

  countLabel.innerText = `${state.cart.length} item${state.cart.length !== 1 ? "s" : ""}`;

  if (state.cart.length === 0) {
    itemsContainer.innerHTML = `
      <div style="text-align: center; padding: 64px 0; color: var(--text-muted);">
        <div style="font-size: 48px; margin-bottom: 16px; opacity: 0.3;">🛍️</div>
        <p style="font-family: 'Syne', sans-serif; font-size: 16px; margin-bottom: 8px;">Your cart is empty</p>
        <p style="font-size: 13px;">Add some pieces to get started</p>
        <button class="btn-primary" style="margin-top: 24px;" onclick="toggleCart(false); navigate('shop');">
          Shop Now
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
      </div>
    `;
    footerContainer.style.display = "none";
    return;
  }

  // Populate items
  let itemsHTML = "";
  state.cart.forEach(item => {
    itemsHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 96px; object-fit: cover; border-radius: 6px; flex-shrink: 0;" />
        <div style="flex: 1; min-width: 0;">
          <p style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 14px; margin-bottom: 4px; line-height: 1.3;">${item.name}</p>
          <p style="color: var(--text-muted); font-size: 12px; margin-bottom: 2px;">${item.colorName} · Size ${item.size}</p>
          <p style="color: var(--accent); font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; margin-bottom: 12px;">₹${(item.price * item.qty).toLocaleString()}</p>
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div class="qty-control">
              <button class="qty-btn" onclick="updateQty('${item.key}', -1)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
              <span style="font-family: 'Syne', sans-serif; font-weight: 700; min-width: 20px; text-align: center;">${item.qty}</span>
              <button class="qty-btn" onclick="updateQty('${item.key}', 1)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </button>
            </div>
            <button onclick="removeFromCart('${item.key}')" style="color: var(--text-faint); font-size: 12px; transition: color 0.2s;" onmouseenter="this.style.color=COLORS.danger" onmouseleave="this.style.color=COLORS.textFaint">Remove</button>
          </div>
        </div>
      </div>
    `;
  });

  itemsContainer.innerHTML = itemsHTML;
  footerContainer.style.display = "block";

  // Calculate totals
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  document.getElementById("cart-subtotal-val").innerText = `₹${subtotal.toLocaleString()}`;
  
  const shipVal = document.getElementById("cart-shipping-val");
  if (shipping === 0) {
    shipVal.innerText = "FREE";
    shipVal.style.color = COLORS.success;
  } else {
    shipVal.innerText = `₹${shipping}`;
    shipVal.style.color = COLORS.text;
  }

  const freeMsg = document.getElementById("cart-free-shipping-msg");
  if (shipping > 0) {
    freeMsg.innerText = `Add ₹ ${(999 - subtotal).toLocaleString()} more for free shipping`;
    freeMsg.style.display = "block";
  } else {
    freeMsg.style.display = "none";
  }

  document.getElementById("cart-total-val").innerText = `₹${total.toLocaleString()}`;
}

// ─── COMPONENT: GLOBAL FOOTER ────────────────────────────────────────────────

function renderFooter() {
  const footer = document.getElementById("global-footer");
  
  // Test if newsletter subscribed already in local state
  const isSubscribed = state.isNewsletterSubscribed;

  footer.innerHTML = `
    <div style="max-width: 1400px; margin: 0 auto;">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 48px; margin-bottom: 64px;">
        <div>
          <div style="font-family: 'Syne', sans-serif; font-weight: 800; font-size: 28px; letter-spacing: 0.25em; margin-bottom: 16px;">
            NO<span style="color: var(--accent);">I</span>R
          </div>
          <p style="color: var(--text-muted); font-size: 14px; line-height: 1.7; margin-bottom: 20px;">
            Premium streetwear for those who move differently. Every piece tells a story of craft and intention.
          </p>
          <div style="display: flex; gap: 12px;">
            <div class="social-icon-btn" data-social="instagram" style="width: 38px; height: 38px; background: var(--surface-alt); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--text-muted); cursor: pointer; transition: all 0.2s;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </div>
            <div class="social-icon-btn" data-social="twitter" style="width: 38px; height: 38px; background: var(--surface-alt); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--text-muted); cursor: pointer; transition: all 0.2s;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
            </div>
            <div class="social-icon-btn" data-social="email" style="width: 38px; height: 38px; background: var(--surface-alt); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--text-muted); cursor: pointer; transition: all 0.2s;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </div>
          </div>
        </div>

        <div>
          <h4 style="font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 20px;">Shop</h4>
          ${["New Arrivals", "Best Sellers", "T-Shirts", "Pants", "Jackets", "Hoodies"].map(cat => `
            <div class="footer-link-shop" data-cat="${cat}" style="color: var(--text-muted); font-size: 14px; margin-bottom: 10px; cursor: pointer; transition: color 0.2s;">${cat}</div>
          `).join("")}
        </div>

        <div>
          <h4 style="font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 20px;">Info</h4>
          ${[["About Us", "about"], ["Contact", "contact"], ["Size Guide", "home"], ["Shipping Policy", "home"], ["Returns & Exchanges", "home"]].map(info => `
            <div class="footer-link-info" data-dest="${info[1]}" style="color: var(--text-muted); font-size: 14px; margin-bottom: 10px; cursor: pointer; transition: color 0.2s;">${info[0]}</div>
          `).join("")}
        </div>

        <div>
          <h4 style="font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 20px;">Newsletter</h4>
          <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 16px; line-height: 1.6;">Get early access to drops, style edits, and exclusive offers.</p>
          <div id="newsletter-form-container">
            ${isSubscribed ? `
              <div style="color: var(--success); display: flex; align-items: center; gap: 8px; font-size: 14px;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                You're on the list!
              </div>
            ` : `
              <form id="footer-newsletter-form">
                <input placeholder="Your email address" type="email" id="footer-newsletter-email" style="margin-bottom: 10px;" required />
                <button type="submit" class="btn-primary" style="width: 100%; justify-content: center; padding: 12px 16px;">Subscribe</button>
              </form>
            `}
          </div>
        </div>
      </div>

      <div class="divider" style="margin-bottom: 24px;"></div>
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;">
        <p style="color: var(--text-faint); font-size: 12px;">© 2025 NOIR. All rights reserved. Made with care in India.</p>
        <div style="display: flex; gap: 8px;">
          ${["UPI", "Visa", "Mastercard", "Razorpay"].map(p => `
            <span style="padding: 4px 10px; background: var(--surface-alt); border-radius: 4px; font-size: 10px; color: var(--text-muted); font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.05em;">${p}</span>
          `).join("")}
        </div>
      </div>
    </div>
  `;

  // Attach Footer listeners
  document.querySelectorAll(".social-icon-btn").forEach(b => {
    b.addEventListener("mouseenter", () => {
      b.style.background = COLORS.accent;
      b.style.color = COLORS.bg;
    });
    b.addEventListener("mouseleave", () => {
      b.style.background = "var(--surface-alt)";
      b.style.color = "var(--text-muted)";
    });
  });

  document.querySelectorAll(".footer-link-shop").forEach(link => {
    link.addEventListener("mouseenter", () => link.style.color = COLORS.accent);
    link.addEventListener("mouseleave", () => link.style.color = "var(--text-muted)");
    link.addEventListener("click", (e) => {
      const cat = e.target.getAttribute("data-cat");
      navigate("shop", { category: cat });
    });
  });

  document.querySelectorAll(".footer-link-info").forEach(link => {
    link.addEventListener("mouseenter", () => link.style.color = COLORS.accent);
    link.addEventListener("mouseleave", () => link.style.color = "var(--text-muted)");
    link.addEventListener("click", (e) => {
      const dest = e.target.getAttribute("data-dest");
      navigate(dest);
    });
  });

  // Form Sub
  const newsForm = document.getElementById("footer-newsletter-form");
  if (newsForm) {
    newsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.isNewsletterSubscribed = true;
      showNotification("Subscribed to drop list!");
      renderFooter();
    });
  }
}

// ─── PAGE 1: HOME ────────────────────────────────────────────────────────────

let heroInterval = null;
let heroSlideIndex = 0;

function renderHomePage() {
  const container = document.getElementById("page-home");

  const heroSlides = [
    { title: "Wear the Dark.", sub: "Own the Light.", badge: "New Collection 2025", bg: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=90" },
    { title: "Crafted for", sub: "The Bold.", badge: "Premium Streetwear", bg: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=90" },
    { title: "Luxury", sub: "Redefined.", badge: "Limited Edition Drops", bg: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=90" },
  ];

  const featured = PRODUCTS.filter(p => p.featured).slice(0, 4);
  const newArrivals = PRODUCTS.filter(p => p.newArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter(p => p.bestSeller).slice(0, 4);

  // Home Page HTML Structure
  container.innerHTML = `
    <!-- HERO -->
    <section class="hero-section">
      <div id="hero-slide-wrapper">
        ${heroSlides.map((slide, i) => `
          <div class="hero-slide ${i === heroSlideIndex ? "active" : ""}" style="background-image: url('${slide.bg}');">
            <div class="hero-overlay"></div>
          </div>
        `).join("")}
      </div>

      <div class="hero-content">
        <div id="hero-details-container">
          <!-- Slide dynamic content -->
        </div>
      </div>

      <!-- Slide dots -->
      <div class="slide-dots">
        ${heroSlides.map((_, i) => `
          <button class="slide-dot ${i === heroSlideIndex ? "active" : ""}" data-index="${i}"></button>
        `).join("")}
      </div>

      <!-- Scroll hint -->
      <div class="scroll-hint">
        <div class="scroll-line"></div>
        <span class="scroll-text">Scroll</span>
      </div>
    </section>

    <!-- STATS BAR -->
    <section class="stats-bar">
      <div class="stats-inner">
        ${[["10,000+", "Happy Customers"], ["320 GSM", "Premium Fabric"], ["Free Ship", "Orders ₹999+"], ["Easy Returns", "7-Day Policy"]].map(([val, label]) => `
          <div class="stat-item">
            <div class="stat-val">${val}</div>
            <div class="stat-label">${label}</div>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- FEATURED PRODUCTS -->
    <section style="padding: 96px 32px;">
      <div style="max-width: 1400px; margin: 0 auto;">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 48px; flex-wrap: wrap; gap: 16px;">
          <div>
            <div class="section-label" style="margin-bottom: 12px;">Curated Selection</div>
            <h2 style="font-size: clamp(32px, 5vw, 52px);">Featured Pieces</h2>
          </div>
          <button class="btn-ghost" onclick="navigate('shop')">
            View All
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
        <div class="product-grid">
          ${featured.map((p, i) => createProductCardHTML(p, i)).join("")}
        </div>
      </div>
    </section>

    <!-- STORY BANNER -->
    <section style="background: var(--surface); padding: 96px 32px;">
      <div class="split-grid" style="max-width: 1200px; margin: 0 auto;">
        <div style="animation: fadeUp 0.8s both;">
          <div class="section-label" style="margin-bottom: 16px;">Our Philosophy</div>
          <h2 style="font-size: clamp(28px, 4vw, 48px); margin-bottom: 24px; line-height: 1.2;">
            Clothes That<br />
            <span style="color: var(--accent); font-style: italic; font-family: 'Cormorant Garamond', serif; font-weight: 400;">Speak Without Words</span>
          </h2>
          <p style="color: var(--text-muted); font-size: 16px; line-height: 1.8; margin-bottom: 24px;">
            NOIR was born from a simple belief: that premium quality shouldn't require a premium price that prices out the majority. Every stitch, every fabric choice, every silhouette is deliberate.
          </p>
          <p style="color: var(--text-muted); font-size: 16px; line-height: 1.8; margin-bottom: 32px;">
            We source the finest fabrics directly—320 GSM French terry, Japanese ripstop nylon, Italian linen blends—and cut out the middleman so you get luxury at a price that feels honest.
          </p>
          <button class="btn-primary" onclick="navigate('about')">
            Read Our Story
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
        <div style="position: relative; height: 520px;">
          <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=90" alt="Brand story" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;" />
          <div style="position: absolute; bottom: 32px; left: -24px; background: var(--bg); border: 1px solid var(--border); padding: 20px 28px; border-radius: 8px; box-shadow: 0 16px 48px rgba(0,0,0,0.6)">
            <div style="font-family: 'Syne', sans-serif; font-weight: 800; font-size: 32px; color: var(--accent);">2019</div>
            <div style="color: var(--text-muted); font-size: 13px;">Founded in Mumbai</div>
          </div>
        </div>
      </div>
    </section>

    <!-- NEW ARRIVALS -->
    <section style="padding: 96px 32px;">
      <div style="max-width: 1400px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 56px;">
          <div class="section-label section-label-center" style="margin-bottom: 12px;">Just Dropped</div>
          <h2 style="font-size: clamp(32px, 5vw, 52px);">New Arrivals</h2>
        </div>
        <div class="product-grid">
          ${newArrivals.map((p, i) => createProductCardHTML(p, i)).join("")}
        </div>
      </div>
    </section>

    <!-- BEST SELLERS -->
    <section style="background: var(--surface); padding: 96px 32px;">
      <div style="max-width: 1400px; margin: 0 auto;">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 48px; flex-wrap: wrap; gap: 16px;">
          <div>
            <div class="section-label" style="margin-bottom: 12px;">Community Picks</div>
            <h2 style="font-size: clamp(32px, 5vw, 52px);">Best Sellers</h2>
          </div>
        </div>
        <div class="product-grid">
          ${bestSellers.map((p, i) => createProductCardHTML(p, i)).join("")}
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section style="padding: 96px 32px; background: var(--bg);">
      <div style="max-width: 1200px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 56px;">
          <div class="section-label section-label-center" style="margin-bottom: 12px;">Real Reviews</div>
          <h2 style="font-size: clamp(32px, 5vw, 52px);">What They're Saying</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px;">
          ${TESTIMONIALS.map((t, i) => `
            <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 28px; animation: fadeUp 0.6s ${i * 0.1}s both;">
              <div style="display: flex; gap: 2px; margin-bottom: 16px;">
                ${getStarsHTML(t.rating)}
              </div>
              <p style="color: var(--text-muted); font-size: 15px; line-height: 1.7; margin-bottom: 20px; font-style: italic; font-family: 'Cormorant Garamond', serif; font-size: 17px;">
                "${t.text}"
              </p>
              <div style="display: flex; align-items: center; gap: 12px;">
                <div style="width: 40px; height: 40px; background: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-weight: 700; color: var(--bg); font-size: 13px;">${t.avatar}</div>
                <div>
                  <div style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 14px;">${t.name}</div>
                  <div style="color: var(--text-muted); font-size: 12px;">${t.location}</div>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <!-- NEWSLETTER -->
    <section style="background: var(--accent); padding: 80px 32px; text-align: center;">
      <div style="max-width: 600px; margin: 0 auto;">
        <h2 style="font-family: 'Cormorant Garamond', serif; font-size: clamp(32px, 5vw, 52px); font-weight: 400; color: var(--bg); margin-bottom: 16px; line-height: 1.2;">
          Get First Access to<br />Every Drop
        </h2>
        <p style="color: rgba(10,10,10,0.6); font-size: 15px; margin-bottom: 32px;">Join 10,000+ members who get early access, exclusive offers, and style inspiration.</p>
        <form id="newsletter-form-home" style="display: flex; gap: 12px; max-width: 480px; margin: 0 auto; flex-wrap: wrap;">
          <input placeholder="Enter your email" type="email" style="flex: 1; min-width: 200px; background: rgba(255,255,255,0.2); border: 1px solid rgba(10,10,10,0.2); color: var(--bg);" required />
          <button type="submit" style="background: var(--bg); color: var(--text); padding: 14px 28px; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; border-radius: 4px; white-space: nowrap; transition: all 0.2s;"
            onmouseenter="this.style.background=COLORS.surface"
            onmouseleave="this.style.background=COLORS.bg">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  `;

  // Start Slide Interval Loop
  updateHeroSlideVisuals(heroSlides);
  if (heroInterval) clearInterval(heroInterval);
  heroInterval = setInterval(() => {
    heroSlideIndex = (heroSlideIndex + 1) % heroSlides.length;
    updateHeroSlideVisuals(heroSlides);
  }, 5000);

  // Attach Slide Dot Listeners
  document.querySelectorAll(".slide-dot").forEach(dot => {
    dot.addEventListener("click", (e) => {
      const idx = parseInt(e.target.getAttribute("data-index"));
      heroSlideIndex = idx;
      updateHeroSlideVisuals(heroSlides);
      // reset interval
      clearInterval(heroInterval);
      heroInterval = setInterval(() => {
        heroSlideIndex = (heroSlideIndex + 1) % heroSlides.length;
        updateHeroSlideVisuals(heroSlides);
      }, 5000);
    });
  });

  // Attach Home Newsletter Listener
  const formHome = document.getElementById("newsletter-form-home");
  if (formHome) {
    formHome.addEventListener("submit", (e) => {
      e.preventDefault();
      state.isNewsletterSubscribed = true;
      showNotification("Welcome to the NOIR Inner Circle!");
      renderFooter();
      formHome.innerHTML = `<div style="color: var(--bg); font-weight: 700; font-size: 18px; margin: 16px 0;">✓ You are officially on the drop list!</div>`;
    });
  }
}

function updateHeroSlideVisuals(slides) {
  // Update slide active class
  const slidesDivs = document.querySelectorAll(".hero-slide");
  slidesDivs.forEach((div, i) => {
    if (i === heroSlideIndex) {
      div.classList.add("active");
    } else {
      div.classList.remove("active");
    }
  });

  // Update dots active class
  const dots = document.querySelectorAll(".slide-dot");
  dots.forEach((dot, i) => {
    if (i === heroSlideIndex) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });

  // Update detail texts
  const detailContainer = document.getElementById("hero-details-container");
  if (!detailContainer) return;
  const slide = slides[heroSlideIndex];
  
  detailContainer.innerHTML = `
    <div style="animation: fadeUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) both;">
      <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 24px;">
        <div style="width: 40px; height: 1px; background: var(--accent);"></div>
        <span style="font-family: 'Syne', sans-serif; font-size: 11px; letter-spacing: 0.25em; text-transform: uppercase; color: var(--accent);">
          ${slide.badge}
        </span>
      </div>
      <h1 style="font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: clamp(56px, 10vw, 110px); line-height: 0.95; margin-bottom: 8px; letter-spacing: -0.02em;">
        ${slide.title}
      </h1>
      <h1 style="font-family: 'Cormorant Garamond', serif; font-weight: 300; font-style: italic; font-size: clamp(56px, 10vw, 110px); line-height: 0.95; margin-bottom: 40px; letter-spacing: -0.02em; color: var(--accent);">
        ${slide.sub}
      </h1>
      <div style="display: flex; gap: 16px; flex-wrap: wrap;">
        <button class="btn-primary" onclick="navigate('shop')" style="font-size: 13px;">
          Explore Collection 
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 4px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
        <button class="btn-ghost" onclick="navigate('about')">
          Our Story
        </button>
      </div>
    </div>
  `;
}

// ─── PAGE 2: SHOP ────────────────────────────────────────────────────────────

// Keep track of shop filters
let shopFilters = {
  search: "",
  category: "All",
  sortBy: "featured"
};

function renderShopPage() {
  const container = document.getElementById("page-shop");

  // Sync params from navigate search/category options
  if (state.pageParams.search !== undefined) {
    shopFilters.search = state.pageParams.search;
    delete state.pageParams.search; // prevent double sync
  }
  if (state.pageParams.category !== undefined) {
    shopFilters.category = state.pageParams.category;
    delete state.pageParams.category;
  }

  const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];

  container.innerHTML = `
    <div style="padding-top: 88px; min-height: 100vh;">
      <!-- Header -->
      <div style="background: var(--surface); padding: 48px 32px; border-bottom: 1px solid var(--border);">
        <div style="max-width: 1400px; margin: 0 auto;">
          <div class="section-label" style="margin-bottom: 12px;">Explore</div>
          <h1 style="font-size: clamp(36px, 6vw, 72px); margin-bottom: 8px;">The Collection</h1>
          <p style="color: var(--text-muted); font-size: 15px;" id="shop-result-count">0 pieces available</p>
        </div>
      </div>

      <div style="max-width: 1400px; margin: 0 auto; padding: 32px 32px;">
        <!-- Filter Bar -->
        <div style="display: flex; gap: 12px; margin-bottom: 32px; flex-wrap: wrap; align-items: center;">
          
          <!-- Search box -->
          <div style="position: relative; flex: 1 1 200px;">
            <span style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-muted); display: flex;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path>
              </svg>
            </span>
            <input placeholder="Search products..." id="shop-search-input" value="${shopFilters.search}" style="padding-left: 40px;" />
          </div>

          <!-- Category pills -->
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${categories.map(cat => `
              <button class="shop-cat-pill" data-cat="${cat}"
                style="padding: 8px 16px; border-radius: 20px; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600;
                       letter-spacing: 0.08em; text-transform: uppercase; transition: all 0.2s;
                       background: ${shopFilters.category === cat ? COLORS.accent : "var(--surface)"};
                       color: ${shopFilters.category === cat ? COLORS.bg : "var(--text-muted)"};
                       border: 1px solid ${shopFilters.category === cat ? COLORS.accent : "var(--border)"};">
                ${cat}
              </button>
            `).join("")}
          </div>

          <!-- Sort options dropdown -->
          <select id="shop-sort-select" style="width: auto; flex: 0 0 auto;">
            <option value="featured" ${shopFilters.sortBy === "featured" ? "selected" : ""}>Featured</option>
            <option value="newest" ${shopFilters.sortBy === "newest" ? "selected" : ""}>Newest</option>
            <option value="price-asc" ${shopFilters.sortBy === "price-asc" ? "selected" : ""}>Price: Low–High</option>
            <option value="price-desc" ${shopFilters.sortBy === "price-desc" ? "selected" : ""}>Price: High–Low</option>
            <option value="rating" ${shopFilters.sortBy === "rating" ? "selected" : ""}>Top Rated</option>
          </select>
        </div>

        <!-- Grid Container -->
        <div id="shop-product-grid" class="product-grid">
          <!-- Dynamic Products -->
        </div>
      </div>
    </div>
  `;

  // Attach interactive listeners for filtering
  const searchInp = document.getElementById("shop-search-input");
  searchInp.addEventListener("input", (e) => {
    shopFilters.search = e.target.value;
    updateShopProductsList();
  });

  document.querySelectorAll(".shop-cat-pill").forEach(pill => {
    pill.addEventListener("click", (e) => {
      const cat = e.target.getAttribute("data-cat");
      shopFilters.category = cat;
      
      // Update classes in pills
      document.querySelectorAll(".shop-cat-pill").forEach(p => {
        const pcat = p.getAttribute("data-cat");
        if (pcat === cat) {
          p.style.background = COLORS.accent;
          p.style.color = COLORS.bg;
          p.style.borderColor = COLORS.accent;
        } else {
          p.style.background = "var(--surface)";
          p.style.color = "var(--text-muted)";
          p.style.borderColor = "var(--border)";
        }
      });
      
      updateShopProductsList();
    });
  });

  const sortSel = document.getElementById("shop-sort-select");
  sortSel.addEventListener("change", (e) => {
    shopFilters.sortBy = e.target.value;
    updateShopProductsList();
  });

  // Render list initially
  updateShopProductsList();
}

function updateShopProductsList() {
  const grid = document.getElementById("shop-product-grid");
  const countLabel = document.getElementById("shop-result-count");

  // Apply filters
  let filtered = PRODUCTS.filter(p => {
    const matchCat = shopFilters.category === "All" || p.category === shopFilters.category;
    const matchSearch = !shopFilters.search || 
                        p.name.toLowerCase().includes(shopFilters.search.toLowerCase()) || 
                        p.category.toLowerCase().includes(shopFilters.search.toLowerCase());
    return matchCat && matchSearch;
  });

  // Apply Sort
  filtered.sort((a, b) => {
    if (shopFilters.sortBy === "price-asc") return a.price - b.price;
    if (shopFilters.sortBy === "price-desc") return b.price - a.price;
    if (shopFilters.sortBy === "rating") return b.rating - a.rating;
    if (shopFilters.sortBy === "newest") return b.newArrival - a.newArrival; // simple boolean sort
    return 0; // featured
  });

  countLabel.innerText = `${filtered.length} piece${filtered.length !== 1 ? "s" : ""} available`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 96px 0; color: var(--text-muted);">
        <p style="font-family: 'Syne', sans-serif; font-size: 20px; margin-bottom: 8px;">No products found</p>
        <p>Try adjusting your filters</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((p, idx) => createProductCardHTML(p, idx)).join("");
}

// ─── PAGE 3: PRODUCT DETAIL ──────────────────────────────────────────────────

// Detail state
let productPageState = {
  selectedImg: 0,
  selectedSize: "",
  selectedColor: 0,
  qty: 1,
  sizeError: false,
  tab: "description"
};

function renderProductPage() {
  const container = document.getElementById("page-product");
  const pid = state.pageParams.id;
  const product = PRODUCTS.find(p => p.id === pid);

  if (!product) {
    container.innerHTML = `
      <div style="padding-top: 120px; text-align: center; padding-bottom: 120px;">
        <h2>Product not found</h2>
        <button class="btn-primary" style="margin-top: 24px;" onclick="navigate('shop')">Back to Shop</button>
      </div>
    `;
    return;
  }

  // Reset page states
  productPageState.selectedImg = 0;
  productPageState.selectedSize = "";
  productPageState.selectedColor = 0;
  productPageState.qty = 1;
  productPageState.sizeError = false;
  productPageState.tab = "description";

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const renderContent = () => {
    const isWishlisted = state.wishlist.includes(product.id);
    
    container.innerHTML = `
      <div style="padding-top: 88px; min-height: 100vh;">
        <div style="max-width: 1400px; margin: 0 auto; padding: 40px 32px;">
          
          <!-- Breadcrumb -->
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 32px; color: var(--text-muted); font-size: 13px;">
            <span style="cursor: pointer; transition: color 0.2s;" onclick="navigate('home')">Home</span>
            <span>/</span>
            <span style="cursor: pointer; transition: color 0.2s;" onclick="navigate('shop')">Shop</span>
            <span>/</span>
            <span style="color: var(--text);">${product.name}</span>
          </div>

          <div class="product-detail-layout">
            <!-- Left Side: Image Gallery -->
            <div style="display: flex; gap: 16px;">
              <div class="gallery-thumbs">
                ${product.images.map((img, i) => `
                  <div class="gallery-thumb ${i === productPageState.selectedImg ? "active" : ""}" data-index="${i}">
                    <img src="${img}" alt="" />
                  </div>
                `).join("")}
              </div>
              <div class="gallery-main">
                <img src="${product.images[productPageState.selectedImg]}" alt="${product.name}" id="main-product-img" />
                ${discount >= 20 ? `
                  <div style="position: absolute; top: 16px; left: 16px; background: var(--danger); color: #fff; padding: 6px 14px; border-radius: 4px; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px;">
                    -${discount}%
                  </div>
                ` : ""}
              </div>
            </div>

            <!-- Right Side: Info Panel -->
            <div style="animation: fadeUp 0.6s both;">
              <div style="margin-bottom: 8px;">
                <span style="font-size: 12px; color: var(--text-muted); letter-spacing: 0.15em; text-transform: uppercase; font-family: 'Syne', sans-serif;">${product.category}</span>
              </div>
              <h1 style="font-size: clamp(24px, 4vw, 40px); margin-bottom: 16px; line-height: 1.2;">${product.name}</h1>

              <!-- Rating -->
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 24px;">
                <div style="display: flex;">
                  ${getStarsHTML(product.rating)}
                </div>
                <span style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 15px;">${product.rating}</span>
                <span style="color: var(--text-muted); font-size: 13px;">(${product.reviews} reviews)</span>
              </div>

              <!-- Price Info -->
              <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 32px; padding: 20px 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);">
                <span style="font-family: 'Syne', sans-serif; font-weight: 800; font-size: 36px; color: var(--accent);">₹${product.price.toLocaleString()}</span>
                <div>
                  <div style="text-decoration: line-through; color: var(--text-faint); font-size: 16px;">₹${product.originalPrice.toLocaleString()}</div>
                  <div style="color: var(--success); font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600;">You save ₹${(product.originalPrice - product.price).toLocaleString()}</div>
                </div>
              </div>

              <!-- Colors selection -->
              <div style="margin-bottom: 24px;">
                <p style="font-family: 'Syne', sans-serif; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 12px; color: var(--text-muted);">
                  Color: <span style="color: var(--text);" id="color-name-label">${product.colorNames[productPageState.selectedColor]}</span>
                </p>
                <div style="display: flex; gap: 10px;">
                  ${product.colors.map((c, i) => `
                    <button class="color-option ${i === productPageState.selectedColor ? "active" : ""}" data-index="${i}" style="background: ${c}; border: 3px solid transparent;"></button>
                  `).join("")}
                </div>
              </div>

              <!-- Sizes selection -->
              <div style="margin-bottom: 28px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                  <p style="font-family: 'Syne', sans-serif; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted);">
                    Size: <span style="color: var(--text);" id="size-name-label">${productPageState.selectedSize}</span>
                  </p>
                  <span style="font-size: 12px; color: var(--accent); cursor: pointer;" onclick="showNotification('Heavyweight boxy fit. Size down for regular fit.', 'success')">Size Guide</span>
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  ${product.sizes.map(s => `
                    <button class="size-option ${productPageState.selectedSize === s ? "active" : ""} ${productPageState.sizeError ? "error" : ""}" data-size="${s}">${s}</button>
                  `).join("")}
                </div>
                <p style="color: var(--danger); font-size: 12px; margin-top: 8px; display: ${productPageState.sizeError ? "block" : "none"};" id="size-err-msg">Please select a size</p>
              </div>

              <!-- Qty & Add triggers -->
              <div style="display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; border: 1px solid var(--border); border-radius: 6px; overflow: hidden;">
                  <button class="btn-qty-detail" id="qty-minus" style="width: 44px; height: 52px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); cursor: pointer;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  </button>
                  <span style="width: 44px; text-align: center; font-family: 'Syne', sans-serif; font-weight: 700;" id="qty-val">${productPageState.qty}</span>
                  <button class="btn-qty-detail" id="qty-plus" style="width: 44px; height: 52px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); cursor: pointer;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  </button>
                </div>
                <button class="btn-primary" style="flex: 1; justify-content: center; min-width: 140px;" id="add-to-cart-btn">
                  Add to Cart
                </button>
                <button id="wishlist-detail-btn" style="width: 52px; height: 52px; border: 1px solid var(--border); border-radius: 6px; display: flex; align-items: center; justify-content: center; color: ${isWishlisted ? COLORS.accent : "var(--text-muted)"}; transition: all 0.2s; cursor: pointer;"
                  onmouseenter="this.style.borderColor=COLORS.accent" onmouseleave="this.style.borderColor='var(--border)'">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                  </svg>
                </button>
              </div>

              <button class="btn-ghost" style="width: 100%; justify-content: center; margin-bottom: 28px;" id="buy-now-btn">
                Buy Now — Checkout Directly
              </button>

              <!-- Trust elements -->
              <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: 6px; color: var(--text-muted); font-size: 12px;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  Secure Payment
                </div>
                <div style="display: flex; align-items: center; gap: 6px; color: var(--text-muted); font-size: 12px;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                  Free Shipping ₹999+
                </div>
                <div style="display: flex; align-items: center; gap: 6px; color: var(--text-muted); font-size: 12px;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>
                  7-Day Returns
                </div>
              </div>

            </div>
          </div>

          <!-- Description Tabs -->
          <div style="margin-top: 64px;">
            <div style="display: flex; border-bottom: 1px solid var(--border); margin-bottom: 32px;">
              <button class="tab-btn ${productPageState.tab === "description" ? "active" : ""}" data-tab="description">Description</button>
              <button class="tab-btn ${productPageState.tab === "details" ? "active" : ""}" data-tab="details">Details</button>
              <button class="tab-btn ${productPageState.tab === "reviews" ? "active" : ""}" data-tab="reviews">Reviews</button>
            </div>

            <div id="product-tab-content">
              <!-- Dynamically switched below -->
            </div>
          </div>

          <!-- Related Products Grid -->
          ${related.length > 0 ? `
            <div style="margin-top: 80px;">
              <h2 style="font-size: clamp(24px, 3vw, 36px); margin-bottom: 32px;">You May Also Like</h2>
              <div class="product-grid">
                ${related.map((p, idx) => createProductCardHTML(p, idx)).join("")}
              </div>
            </div>
          ` : ""}

        </div>
      </div>
    `;

    // Attach Tab renderer
    updateTabContent();

    // Attach local element listeners
    document.querySelectorAll(".gallery-thumb").forEach(thumb => {
      thumb.addEventListener("click", (e) => {
        const idx = parseInt(e.currentTarget.getAttribute("data-index"));
        productPageState.selectedImg = idx;
        
        // update thumb actives
        document.querySelectorAll(".gallery-thumb").forEach((t, j) => {
          if (j === idx) t.classList.add("active");
          else t.classList.remove("active");
        });
        // update main picture
        document.getElementById("main-product-img").src = product.images[idx];
      });
    });

    document.querySelectorAll(".color-option").forEach(colorBtn => {
      colorBtn.addEventListener("click", (e) => {
        const idx = parseInt(e.target.getAttribute("data-index"));
        productPageState.selectedColor = idx;
        
        // update class
        document.querySelectorAll(".color-option").forEach((c, j) => {
          if (j === idx) c.classList.add("active");
          else c.classList.remove("active");
        });
        document.getElementById("color-name-label").innerText = product.colorNames[idx];
      });
    });

    document.querySelectorAll(".size-option").forEach(sizeBtn => {
      sizeBtn.addEventListener("click", (e) => {
        const size = e.target.getAttribute("data-size");
        productPageState.selectedSize = size;
        productPageState.sizeError = false;
        
        document.getElementById("size-err-msg").style.display = "none";
        document.getElementById("size-name-label").innerText = size;

        document.querySelectorAll(".size-option").forEach(s => {
          s.classList.remove("error");
          if (s.getAttribute("data-size") === size) s.classList.add("active");
          else s.classList.remove("active");
        });
      });
    });

    document.getElementById("qty-minus").addEventListener("click", () => {
      if (productPageState.qty > 1) {
        productPageState.qty--;
        document.getElementById("qty-val").innerText = productPageState.qty;
      }
    });

    document.getElementById("qty-plus").addEventListener("click", () => {
      productPageState.qty++;
      document.getElementById("qty-val").innerText = productPageState.qty;
    });

    document.getElementById("wishlist-detail-btn").addEventListener("click", () => {
      handleToggleWishlist(product.id);
    });

    document.getElementById("add-to-cart-btn").addEventListener("click", () => {
      if (!productPageState.selectedSize) {
        triggerSizeError();
        return;
      }
      addToCart(product, productPageState.selectedSize, product.colors[productPageState.selectedColor], productPageState.qty);
    });

    document.getElementById("buy-now-btn").addEventListener("click", () => {
      if (!productPageState.selectedSize) {
        triggerSizeError();
        return;
      }
      // Add and redirect
      addToCart(product, productPageState.selectedSize, product.colors[productPageState.selectedColor], productPageState.qty);
      navigate("checkout");
    });

    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const tab = e.target.getAttribute("data-tab");
        productPageState.tab = tab;
        
        document.querySelectorAll(".tab-btn").forEach(b => {
          if (b.getAttribute("data-tab") === tab) b.classList.add("active");
          else b.classList.remove("active");
        });
        updateTabContent();
      });
    });
  };

  const triggerSizeError = () => {
    productPageState.sizeError = true;
    document.getElementById("size-err-msg").style.display = "block";
    document.querySelectorAll(".size-option").forEach(s => s.classList.add("error"));
  };

  const updateTabContent = () => {
    const tabWrap = document.getElementById("product-tab-content");
    if (productPageState.tab === "description") {
      tabWrap.innerHTML = `
        <div style="max-width: 680px; animation: fadeIn 0.4s ease both;">
          <p style="color: var(--text-muted); font-size: 16px; line-height: 1.8;">${product.description}</p>
        </div>
      `;
    } else if (productPageState.tab === "details") {
      tabWrap.innerHTML = `
        <ul style="max-width: 480px; list-style: none; animation: fadeIn 0.4s ease both;">
          ${product.details.map(detail => `
            <li style="display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 14px;">
              <span style="color: var(--accent); display: flex;">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </span>
              ${detail}
            </li>
          `).join("")}
        </ul>
      `;
    } else if (productPageState.tab === "reviews") {
      tabWrap.innerHTML = `
        <div style="max-width: 640px; animation: fadeIn 0.4s ease both;">
          <div style="display: flex; align-items: center; gap: 24px; padding: 24px; background: var(--surface); border-radius: 10px; margin-bottom: 24px; flex-wrap: wrap;">
            <div style="text-align: center;">
              <div style="font-family: 'Syne', sans-serif; font-weight: 800; font-size: 48px; color: var(--accent);">${product.rating}</div>
              <div style="display: flex; justify-content: center; margin-bottom: 4px;">
                ${getStarsHTML(product.rating)}
              </div>
              <div style="color: var(--text-muted); font-size: 12px; margin-top: 4px;">${product.reviews} reviews</div>
            </div>
            <div style="flex: 1; min-width: 200px;">
              ${[5, 4, 3, 2, 1].map(starsVal => {
                const pct = starsVal === 5 ? 75 : starsVal === 4 ? 15 : 5;
                return `
                  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                    <span style="font-size: 12px; color: var(--text-muted); width: 8px;">${starsVal}</span>
                    <div class="rating-bar">
                      <div class="rating-bar-fill" style="width: ${pct}%;"></div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
          
          ${TESTIMONIALS.slice(0, 3).map(reviewItem => `
            <div style="padding: 20px 0; border-bottom: 1px solid var(--border);">
              <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                <div style="width: 36px; height: 36px; background: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: 'Syne', sans-serif; font-weight: 700; color: var(--bg); font-size: 12px;">${reviewItem.avatar}</div>
                <div>
                  <div style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 14px;">${reviewItem.name}</div>
                  <div style="display: flex;">${getStarsHTML(5)}</div>
                </div>
              </div>
              <p style="color: var(--text-muted); font-size: 14px; line-height: 1.7;">${reviewItem.text}</p>
            </div>
          `).join("")}
        </div>
      `;
    }
  };

  renderContent();
}

// ─── PAGE 4: FULL CART ────────────────────────────────────────────────────────

function renderCartPage() {
  const container = document.getElementById("page-cart");

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div style="padding-top: 88px; min-height: 100vh;">
        <div style="max-width: 1200px; margin: 0 auto; padding: 40px 32px; text-align: center;">
          <div style="font-size: 64px; margin-bottom: 24px;">🛍️</div>
          <h2 style="margin-bottom: 12px;">Your cart is empty</h2>
          <p style="color: var(--text-muted); margin-bottom: 32px;">Discover pieces that speak to you</p>
          <button class="btn-primary" onclick="navigate('shop')">
            Start Shopping
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 4px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
      </div>
    `;
    return;
  }

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  container.innerHTML = `
    <div style="padding-top: 88px; min-height: 100vh;">
      <div style="max-width: 1200px; margin: 0 auto; padding: 40px 32px;">
        
        <div style="margin-bottom: 40px;">
          <div class="section-label" style="margin-bottom: 8px;">Review</div>
          <h1 style="font-size: clamp(32px, 5vw, 52px);">Your Cart</h1>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 380px; gap: 40px; align-items: start;" class="split-grid">
          
          <!-- Cart Items List Left Side -->
          <div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
              <p style="color: var(--text-muted); font-size: 14px;">${state.cart.length} item${state.cart.length !== 1 ? "s" : ""}</p>
              <button onclick="handleClearCartAll()" style="color: var(--text-faint); font-size: 12px; transition: color 0.2s;" onmouseenter="this.style.color=COLORS.danger" onmouseleave="this.style.color=COLORS.textFaint">Clear All</button>
            </div>

            <div id="cart-page-items-list">
              ${state.cart.map(item => `
                <div style="display: flex; gap: 20px; padding: 24px 0; border-bottom: 1px solid var(--border); animation: fadeIn 0.3s ease;">
                  <img src="${item.image}" alt="${item.name}" style="width: 100px; height: 120px; object-fit: cover; border-radius: 8px; flex-shrink: 0; cursor: pointer;" onclick="navigate('product', { id: '${item.productId}' })" />
                  <div style="flex: 1; min-width: 0;">
                    
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 6px;">
                      <h3 style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 16px; line-height: 1.3; cursor: pointer;" onclick="navigate('product', { id: '${item.productId}' })">${item.name}</h3>
                      <button onclick="removeFromCart('${item.key}')" style="color: var(--text-faint); flex-shrink: 0; transition: color 0.2s;" onmouseenter="this.style.color=COLORS.danger" onmouseleave="this.style.color=COLORS.textFaint">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                      </button>
                    </div>

                    <p style="color: var(--text-muted); font-size: 13px; margin-bottom: 16px;">${item.colorName} · Size ${item.size}</p>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                      <div style="display: flex; align-items: center; border: 1px solid var(--border); border-radius: 6px; overflow: hidden;">
                        <button onclick="updateQty('${item.key}', -1)" style="width: 36px; height: 40px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); cursor: pointer;" onmouseenter="this.style.background=COLORS.surfaceAlt" onmouseleave="this.style.background='transparent'">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                        <span style="width: 40px; text-align: center; font-family: 'Syne', sans-serif; font-weight: 700;">${item.qty}</span>
                        <button onclick="updateQty('${item.key}', 1)" style="width: 36px; height: 40px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); cursor: pointer;" onmouseenter="this.style.background=COLORS.surfaceAlt" onmouseleave="this.style.background='transparent'">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        </button>
                      </div>
                      <div style="font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; color: var(--accent);">₹${(item.price * item.qty).toLocaleString()}</div>
                    </div>

                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Summary Card Right Side -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 28px; position: sticky; top: 100px;">
            <h3 style="font-family: 'Syne', sans-serif; font-size: 18px; margin-bottom: 24px;">Order Summary</h3>
            
            <div style="display: flex; justify-content: space-between; font-size: 14px; color: var(--text-muted); margin-bottom: 10px;">
              <span>Subtotal</span><span>₹${subtotal.toLocaleString()}</span>
            </div>
            
            <div style="display: flex; justify-content: space-between; font-size: 14px; color: var(--text-muted); margin-bottom: 16px;">
              <span>Shipping</span><span style="color: ${shipping === 0 ? COLORS.success : COLORS.text};">${shipping === 0 ? "FREE" : `₹${shipping}`}</span>
            </div>
            
            ${shipping > 0 ? `
              <div style="background: rgba(200,169,110,0.08); border: 1px solid rgba(200,169,110,0.2); border-radius: 6px; padding: 10px 14px; margin-bottom: 16px;">
                <p style="font-size: 12px; color: var(--accent);">Add ₹ ${(999 - subtotal).toLocaleString()} more for FREE shipping!</p>
              </div>
            ` : ""}
            
            <div class="divider" style="margin-bottom: 16px;"></div>
            
            <div style="display: flex; justify-content: space-between; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 20px; margin-bottom: 24px;">
              <span>Total</span><span style="color: var(--accent);">₹${total.toLocaleString()}</span>
            </div>
            
            <button class="btn-primary" style="width: 100%; justify-content: center; margin-bottom: 12px;" onclick="navigate('checkout')">
              Checkout
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 4px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
            
            <button class="btn-ghost" style="width: 100%; justify-content: center;" onclick="navigate('shop')">
              Continue Shopping
            </button>

            <div style="margin-top: 20px; padding: 16px 0; border-top: 1px solid var(--border);">
              <div style="display: flex; align-items: center; gap: 8px; color: var(--text-muted); font-size: 12px; margin-bottom: 8px;">
                <span style="color: var(--accent); display: flex;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </span>
                256-bit SSL Secure Payment
              </div>
              <div style="display: flex; align-items: center; gap: 8px; color: var(--text-muted); font-size: 12px; margin-bottom: 8px;">
                <span style="color: var(--accent); display: flex;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                </span>
                Express delivery available
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  `;
}

function handleClearCartAll() {
  state.cart = [];
  saveCart();
  renderCartPage();
}

// ─── PAGE 5: SECURE CHECKOUT ──────────────────────────────────────────────────

let checkoutForm = {
  firstName: "", lastName: "", email: "", phone: "",
  address: "", landmark: "", city: "", state: "", pincode: ""
};
let checkoutStep = 1; // 1: address, 2: payment
let checkoutErrors = {};
let checkoutPaymentMethod = "razorpay";
let checkoutLoading = false;

function renderCheckoutPage() {
  const container = document.getElementById("page-checkout");

  if (state.cart.length === 0 && checkoutStep === 1) {
    container.innerHTML = `
      <div style="padding-top: 120px; text-align: center; padding-bottom: 120px;">
        <h2 style="margin-bottom: 16px;">No items to checkout</h2>
        <button class="btn-primary" onclick="navigate('shop')">Go Shopping</button>
      </div>
    `;
    return;
  }

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  const renderCurrentStepContent = () => {
    if (checkoutStep === 1) {
      return `
        <div style="animation: fadeUp 0.4s both;">
          <!-- Contact Info -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 32px; margin-bottom: 24px;">
            <h3 style="font-family: 'Syne', sans-serif; font-size: 16px; margin-bottom: 24px;">Contact Information</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;" class="split-grid">
              ${createFormInputHTML("First Name", "firstName", "text", "Arjun", true, true)}
              ${createFormInputHTML("Last Name", "lastName", "text", "Mehta", true, true)}
              ${createFormInputHTML("Email Address", "email", "email", "arjun@example.com", false, true)}
              ${createFormInputHTML("Phone Number", "phone", "tel", "+91 98765 43210", false, true)}
            </div>
          </div>

          <!-- Shipping Address -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 32px;">
            <h3 style="font-family: 'Syne', sans-serif; font-size: 16px; margin-bottom: 24px;">Shipping Address</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;" class="split-grid">
              <div style="grid-column: span 2;">
                <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">
                  Street Address <span style="color: var(--accent);">*</span>
                </label>
                <input name="address" id="ch-address" placeholder="House no., Building, Street, Area" value="${checkoutForm.address}" style="${checkoutErrors.address ? "border-color: var(--danger);" : ""}" />
                ${checkoutErrors.address ? `<p style="color: var(--danger); font-size: 11px; margin-top: 4px;">Required</p>` : ""}
              </div>
              
              <div>
                <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">
                  Landmark
                </label>
                <input name="landmark" id="ch-landmark" placeholder="Near..." value="${checkoutForm.landmark}" />
              </div>

              <div>
                <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">
                  City <span style="color: var(--accent);">*</span>
                </label>
                <input name="city" id="ch-city" placeholder="Mumbai" value="${checkoutForm.city}" style="${checkoutErrors.city ? "border-color: var(--danger);" : ""}" />
                ${checkoutErrors.city ? `<p style="color: var(--danger); font-size: 11px; margin-top: 4px;">Required</p>` : ""}
              </div>

              <div>
                <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">
                  State <span style="color: var(--accent);">*</span>
                </label>
                <select name="state" id="ch-state" style="${checkoutErrors.state ? "border-color: var(--danger);" : ""}">
                  <option value="">Select State</option>
                  ${STATES.map(s => `<option value="${s}" ${checkoutForm.state === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                ${checkoutErrors.state ? `<p style="color: var(--danger); font-size: 11px; margin-top: 4px;">Required</p>` : ""}
              </div>

              <div>
                <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">
                  Pincode <span style="color: var(--accent);">*</span>
                </label>
                <input name="pincode" id="ch-pincode" placeholder="400001" maxlength="6" value="${checkoutForm.pincode}" style="${checkoutErrors.pincode ? "border-color: var(--danger);" : ""}" />
                ${checkoutErrors.pincode ? `<p style="color: var(--danger); font-size: 11px; margin-top: 4px;">Valid 6-digit pincode required</p>` : ""}
              </div>
            </div>
          </div>

          <button class="btn-primary" style="margin-top: 24px; width: 100%; justify-content: center; padding: 16px 32px; font-size: 14px;" id="continue-payment-btn">
            Continue to Payment
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 6px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
      `;
    } else {
      // Step 2 payment selection
      return `
        <div style="animation: fadeUp 0.4s both;">
          <!-- Address Recap -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 24px; margin-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <h3 style="font-family: 'Syne', sans-serif; font-size: 14px;">Delivering to</h3>
              <button style="font-size: 12px; color: var(--accent); cursor: pointer;" id="edit-address-trigger">Edit</button>
            </div>
            <p style="color: var(--text-muted); font-size: 14px; line-height: 1.6;">
              ${checkoutForm.firstName} ${checkoutForm.lastName} · ${checkoutForm.phone}<br />
              ${checkoutForm.address}${checkoutForm.landmark ? `, ${checkoutForm.landmark}` : ""}<br />
              ${checkoutForm.city}, ${checkoutForm.state} - ${checkoutForm.pincode}
            </p>
          </div>

          <!-- Payment Methods selection cards -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 32px;">
            <h3 style="font-family: 'Syne', sans-serif; font-size: 16px; margin-bottom: 24px;">Payment Method</h3>

            <!-- Card 1: Razorpay simulated -->
            <div class="payment-card ${checkoutPaymentMethod === "razorpay" ? "active" : ""}" data-method="razorpay">
              <div style="display: flex; align-items: center; gap: 14px;">
                <div style="width: 44px; height: 44px; border-radius: 50%; background: ${checkoutPaymentMethod === "razorpay" ? COLORS.accent : "var(--surface-alt)"}; display: flex; align-items: center; justify-content: center; font-size: 20px; transition: all 0.2s;">
                  ⚡
                </div>
                <div style="flex: 1;">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px;">Pay Online</span>
                    <span class="tag tag-new">Recommended</span>
                  </div>
                  <p style="color: var(--text-muted); font-size: 13px; margin-top: 2px;">UPI • Debit/Credit Card • Net Banking • Wallets</p>
                </div>
                <div class="payment-circle"></div>
              </div>
            </div>

            <!-- Card 2: Cash on Delivery -->
            <div class="payment-card ${checkoutPaymentMethod === "cod" ? "active" : ""}" data-method="cod">
              <div style="display: flex; align-items: center; gap: 14px;">
                <div style="width: 44px; height: 44px; border-radius: 50%; background: ${checkoutPaymentMethod === "cod" ? COLORS.accent : "var(--surface-alt)"}; display: flex; align-items: center; justify-content: center; font-size: 20px; transition: all 0.2s;">
                  💰
                </div>
                <div style="flex: 1;">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px;">Cash on Delivery</span>
                  </div>
                  <p style="color: var(--text-muted); font-size: 13px; margin-top: 2px;">Pay when your order arrives</p>
                </div>
                <div class="payment-circle"></div>
              </div>
            </div>

            <div id="payment-warning-note" style="display: ${checkoutPaymentMethod === "razorpay" ? "block" : "none"};">
              <div style="background: rgba(200,169,110,0.06); border: 1px solid rgba(200,169,110,0.15); border-radius: 8px; padding: 12px 16px; margin-top: 8px; margin-bottom: 24px;">
                <p style="font-size: 12px; color: var(--text-muted);">
                  🔒 Secured by <strong style="color: var(--accent);">Razorpay</strong>. Supports UPI (GPay, PhonePe, Paytm), Visa, Mastercard, Amex, Net Banking & all major wallets.
                </p>
              </div>
            </div>

            <button class="btn-primary" style="margin-top: 24px; width: 100%; justify-content: center; padding: 16px 32px; font-size: 14px;" id="place-order-btn" ${checkoutLoading ? "disabled" : ""}>
              ${checkoutLoading ? `
                <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 0.8s linear infinite; margin-right: 8px;"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                Processing...
              ` : `
                ${checkoutPaymentMethod === "cod" ? "Place Order (COD)" : `Pay ₹${total.toLocaleString()}`}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 6px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              `}
            </button>

            <p style="text-align: center; font-size: 11px; color: var(--text-faint); margin-top: 12px; display: flex; align-items: center; justify-content: center; gap: 4px;">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              SSL encrypted · Your data is protected
            </p>
          </div>
        </div>
      `;
    }
  };

  const createFormInputHTML = (label, name, type, placeholder, half, required) => {
    return `
      <div style="grid-column: ${half ? "span 1" : "span 2"};">
        <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">
          ${label}${required ? `<span style="color: var(--accent);"> *</span>` : ""}
        </label>
        <input name="${name}" type="${type}" placeholder="${placeholder}" value="${checkoutForm[name]}" class="checkout-input-field" data-name="${name}" style="${checkoutErrors[name] ? "border-color: var(--danger);" : ""}" />
        ${checkoutErrors[name] ? `<p style="color: var(--danger); font-size: 11px; margin-top: 4px;">${checkoutErrors[name]}</p>` : ""}
      </div>
    `;
  };

  // Main Page Skeleton Injection
  container.innerHTML = `
    <div style="padding-top: 88px; min-height: 100vh;">
      <div style="max-width: 1200px; margin: 0 auto; padding: 40px 32px;">
        
        <div style="margin-bottom: 40px;">
          <div class="section-label" style="margin-bottom: 8px;">Secure Checkout</div>
          <h1 style="font-size: clamp(28px, 4vw, 44px);">Complete Your Order</h1>
        </div>

        <!-- Progress Steps -->
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 48px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <div class="step-dot ${checkoutStep >= 1 ? "active" : ""}">
              ${checkoutStep > 1 ? `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              ` : "1"}
            </div>
            <span style="font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600; color: ${checkoutStep >= 1 ? "var(--text)" : "var(--text-muted)"};">
              Shipping
            </span>
          </div>
          
          <div style="width: 40px; height: 1px; background: ${checkoutStep > 1 ? "var(--accent)" : "var(--border)"}; transition: background 0.3s; margin: 0 8px;"></div>
          
          <div style="display: flex; align-items: center; gap: 8px;">
            <div class="step-dot ${checkoutStep >= 2 ? "active" : ""}">2</div>
            <span style="font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600; color: ${checkoutStep >= 2 ? "var(--text)" : "var(--text-muted)"};">
              Payment
            </span>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 380px; gap: 40px; align-items: start;" class="split-grid">
          <!-- Form Section Left Side -->
          <div id="checkout-form-step-wrapper">
            ${renderCurrentStepContent()}
          </div>

          <!-- Order Summary Section Right Side -->
          <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 28px; position: sticky; top: 100px;">
            <h3 style="font-family: 'Syne', sans-serif; font-size: 16px; margin-bottom: 20px;">Order Summary</h3>
            
            <div style="max-height: 280px; overflow-y: auto; margin-bottom: 20px;" id="checkout-summary-items-list">
              ${state.cart.map(item => `
                <div style="display: flex; gap: 12px; margin-bottom: 16px; align-items: center;">
                  <div style="position: relative; flex-shrink: 0;">
                    <img src="${item.image}" alt="${item.name}" style="width: 56px; height: 68px; object-fit: cover; border-radius: 6px;" />
                    <div style="position: absolute; top: -6px; right: -6px; width: 20px; height: 20px; background: var(--accent); border-radius: 50%; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 10px; color: var(--bg); display: flex; align-items: center; justify-content: center;">
                      ${item.qty}
                    </div>
                  </div>
                  <div style="flex: 1; min-width: 0;">
                    <p style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 13px; line-height: 1.3; margin-bottom: 2px;">${item.name}</p>
                    <p style="color: var(--text-muted); font-size: 11px;">Size ${item.size} · ${item.colorName}</p>
                  </div>
                  <span style="font-family: 'Syne', sans-serif; font-weight: 700; font-size: 14px; color: var(--accent); flex-shrink: 0;">₹${(item.price * item.qty).toLocaleString()}</span>
                </div>
              `).join("")}
            </div>

            <div class="divider" style="margin-bottom: 16px;"></div>
            <div style="display: flex; justify-content: space-between; font-size: 14px; color: var(--text-muted); margin-bottom: 8px;">
              <span>Subtotal</span><span>₹${subtotal.toLocaleString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 14px; color: var(--text-muted); margin-bottom: 16px;">
              <span>Shipping</span><span style="color: ${shipping === 0 ? COLORS.success : COLORS.text};">${shipping === 0 ? "FREE" : `₹${shipping}`}</span>
            </div>
            <div class="divider" style="margin-bottom: 16px;"></div>
            <div style="display: flex; justify-content: space-between; font-family: 'Syne', sans-serif; font-weight: 800; font-size: 20px;">
              <span>Total</span><span style="color: var(--accent);">₹${total.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  `;

  // Attach dynamic checkout listeners
  attachCheckoutStepListeners();
}

function attachCheckoutStepListeners() {
  if (checkoutStep === 1) {
    // Keep local form updates mapped
    document.querySelectorAll(".checkout-input-field").forEach(inp => {
      inp.addEventListener("input", (e) => {
        const name = e.target.getAttribute("data-name");
        checkoutForm[name] = e.target.value;
        checkoutErrors[name] = "";
      });
    });

    // select listener
    const chState = document.getElementById("ch-state");
    if (chState) {
      chState.addEventListener("change", (e) => {
        checkoutForm.state = e.target.value;
        checkoutErrors.state = "";
      });
    }

    // click continue
    const continueBtn = document.getElementById("continue-payment-btn");
    if (continueBtn) {
      continueBtn.addEventListener("click", () => {
        // Collect latest input values to cover edge cases
        checkoutForm.firstName = document.querySelector('[name="firstName"]').value;
        checkoutForm.lastName = document.querySelector('[name="lastName"]').value;
        checkoutForm.email = document.querySelector('[name="email"]').value;
        checkoutForm.phone = document.querySelector('[name="phone"]').value;
        checkoutForm.address = document.querySelector('[name="address"]').value;
        checkoutForm.landmark = document.querySelector('[name="landmark"]').value;
        checkoutForm.city = document.querySelector('[name="city"]').value;
        checkoutForm.state = document.querySelector('[name="state"]').value;
        checkoutForm.pincode = document.querySelector('[name="pincode"]').value;

        // Validation
        const errs = {};
        if (!checkoutForm.firstName.trim()) errs.firstName = "Required";
        if (!checkoutForm.lastName.trim()) errs.lastName = "Required";
        if (!checkoutForm.email.includes("@")) errs.email = "Valid email required";
        if (checkoutForm.phone.length < 10) errs.phone = "Valid phone required";
        if (!checkoutForm.address.trim()) errs.address = "Required";
        if (!checkoutForm.city.trim()) errs.city = "Required";
        if (!checkoutForm.state) errs.state = "Required";
        if (checkoutForm.pincode.length !== 6 || isNaN(checkoutForm.pincode)) errs.pincode = "Valid 6-digit pincode required";

        if (Object.keys(errs).length > 0) {
          checkoutErrors = errs;
          // Re-render checkout page to highlight errors
          renderCheckoutPage();
          return;
        }

        // Switch to Step 2
        checkoutStep = 2;
        renderCheckoutPage();
      });
    }
  } else {
    // Step 2 payment options trigger
    document.querySelectorAll(".payment-card").forEach(card => {
      card.addEventListener("click", (e) => {
        const method = e.currentTarget.getAttribute("data-method");
        checkoutPaymentMethod = method;
        
        // update active visually
        document.querySelectorAll(".payment-card").forEach(c => {
          if (c.getAttribute("data-method") === method) {
            c.classList.add("active");
          } else {
            c.classList.remove("active");
          }
        });
        document.getElementById("payment-warning-note").style.display = method === "razorpay" ? "block" : "none";
        
        // update main checkout btn text
        const orderBtn = document.getElementById("place-order-btn");
        const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
        const total = subtotal + (subtotal > 999 ? 0 : 99);
        
        if (method === "cod") {
          orderBtn.innerHTML = `Place Order (COD) <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 6px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
        } else {
          orderBtn.innerHTML = `Pay ₹${total.toLocaleString()} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 6px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`;
        }
      });
    });

    // edit back trigger
    document.getElementById("edit-address-trigger").addEventListener("click", () => {
      checkoutStep = 1;
      renderCheckoutPage();
    });

    // Pay action trigger
    const placeOrderBtn = document.getElementById("place-order-btn");
    placeOrderBtn.addEventListener("click", async () => {
      checkoutLoading = true;
      // render processing state spinner
      renderCheckoutPage();
      
      const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      const shipping = subtotal > 999 ? 0 : 99;
      const total = subtotal + shipping;

      if (checkoutPaymentMethod === "razorpay") {
        // Load simulated Razorpay Gateway
        const loadScript = () => new Promise(resolve => {
          if (window.Razorpay) { resolve(true); return; }
          const s = document.createElement("script");
          s.src = "https://checkout.razorpay.com/v1/checkout.js";
          s.onload = () => resolve(true);
          s.onerror = () => resolve(false);
          document.body.appendChild(s);
        });

        const loaded = await loadScript();
        if (!loaded) {
          showNotification("Gateway failed to load. Simulating successful checkout instead.", "error");
          // fallback simulation directly
          simulateCheckoutOrder("Online Card / UPI (Simulation)");
          return;
        }

        const orderData = {
          items: [...state.cart],
          customer: { ...checkoutForm },
          amount: total,
          shipping: { 
            name: `${checkoutForm.firstName} ${checkoutForm.lastName}`, 
            phone: checkoutForm.phone, 
            address: checkoutForm.address, 
            city: checkoutForm.city, 
            state: checkoutForm.state, 
            pincode: checkoutForm.pincode 
          }
        };

        const options = {
          key: RAZORPAY_KEY_ID,
          amount: total * 100, // paise
          currency: "INR",
          name: BRAND.name,
          description: `Order for ${state.cart.length} item${state.cart.length > 1 ? "s" : ""}`,
          handler: function (response) {
            // Confirm online purchase
            const finalOrder = {
              ...orderData,
              id: `ORD-${Date.now()}`,
              createdAt: new Date().toISOString(),
              paymentId: response.razorpay_payment_id || `pay_${Math.random().toString(36).substring(2, 11)}`,
              paymentMethod: "Razorpay (Simulation)",
              status: "confirmed"
            };

            state.orders.unshift(finalOrder);
            state.lastOrder = finalOrder;
            
            saveOrders();
            state.cart = [];
            saveCart();

            checkoutLoading = false;
            checkoutStep = 1; // reset checkout steps
            
            navigate("success");
          },
          prefill: {
            name: `${checkoutForm.firstName} ${checkoutForm.lastName}`,
            email: checkoutForm.email,
            contact: checkoutForm.phone
          },
          theme: { color: COLORS.accent },
          modal: {
            ondismiss: () => {
              checkoutLoading = false;
              renderCheckoutPage();
            }
          }
        };

        try {
          const rzp = new window.Razorpay(options);
          rzp.open();
        } catch (e) {
          // If Razorpay SDK restricts sandboxed domain, run simulator immediately
          simulateCheckoutOrder("Razorpay Online Gateway");
        }

      } else {
        // Cash on Delivery Simulation
        setTimeout(() => {
          simulateCheckoutOrder("Cash on Delivery");
        }, 1200);
      }
    });
  }
}

function simulateCheckoutOrder(methodName) {
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = subtotal + (subtotal > 999 ? 0 : 99);

  const order = {
    items: [...state.cart],
    customer: { ...checkoutForm },
    amount: total,
    id: `ORD-${Date.now()}`,
    createdAt: new Date().toISOString(),
    paymentMethod: methodName,
    status: "confirmed"
  };

  state.orders.unshift(order);
  state.lastOrder = order;

  saveOrders();
  state.cart = [];
  saveCart();

  checkoutLoading = false;
  checkoutStep = 1; // reset

  navigate("success");
}

// ─── PAGE 6: ORDER CONFIRMED & CONFETTI ──────────────────────────────────────

function renderSuccessPage() {
  const container = document.getElementById("success-content");
  const order = state.lastOrder || state.orders[0];

  if (!order) {
    container.innerHTML = `
      <div style="padding: 120px 32px;">
        <h2>No completed orders found</h2>
        <button class="btn-primary" style="margin-top: 24px;" onclick="navigate('shop')">Shop Collection</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div style="max-width: 560px; width: 100%; margin: 0 auto; padding-bottom: 64px; animation: fadeUp 0.8s cubic-bezier(0.4,0,0.2,1) both;">
      
      <div style="width: 96px; height: 96px; background: rgba(82,192,122,0.15); border: 2px solid var(--success); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 32px; color: var(--success); font-size: 40px; font-weight: 700;">
        ✓
      </div>

      <div class="section-label section-label-center" style="margin-bottom: 16px;">Order Confirmed</div>
      
      <h1 style="font-size: clamp(32px, 5vw, 52px); margin-bottom: 16px; line-height: 1.2;">
        Thank You for<br />
        <span style="color: var(--accent); font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 400;">Your Order!</span>
      </h1>
      
      <p style="color: var(--text-muted); font-size: 16px; line-height: 1.7; margin-bottom: 32px;">
        We've received your order and will start preparing it right away. You'll receive a confirmation email shortly.
      </p>

      <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 28px; text-align: left; margin-bottom: 32px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
          <div>
            <p style="font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px;">Order ID</p>
            <p style="color: var(--accent); font-family: 'Syne', sans-serif; font-size: 13px; letter-spacing: 0.1em;">${order.id}</p>
          </div>
          <span class="tag tag-new">Confirmed</span>
        </div>

        <div class="divider" style="margin-bottom: 16px;"></div>

        ${order.items.map(item => `
          <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 12px;">
            <img src="${item.image}" alt="${item.name}" style="width: 48px; height: 56px; object-fit: cover; border-radius: 6px;" />
            <div style="flex: 1;">
              <p style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 13px;">${item.name}</p>
              <p style="color: var(--text-muted); font-size: 11px;">Size ${item.size} · Qty ${item.qty}</p>
            </div>
            <span style="color: var(--accent); font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px;">₹${(item.price * item.qty).toLocaleString()}</span>
          </div>
        `).join("")}

        <div class="divider" style="margin-top: 16px; margin-bottom: 16px;"></div>
        
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="color: var(--text-muted); font-size: 14px;">Total Paid</span>
          <span style="font-family: 'Syne', sans-serif; font-weight: 800; font-size: 20px; color: var(--accent);">₹${order.amount.toLocaleString()}</span>
        </div>

        <div class="divider" style="margin-top: 16px; margin-bottom: 16px;"></div>
        <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 4px;">
          Delivering to: <span style="color: var(--text);">${order.customer.firstName} ${order.customer.lastName}, ${order.customer.city}</span>
        </p>
        <p style="font-size: 12px; color: var(--text-muted);">
          Method: <span style="color: var(--text);">${order.paymentMethod}</span>
        </p>
      </div>

      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button class="btn-primary" onclick="navigate('shop')">
          Continue Shopping
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 4px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
        <button class="btn-ghost" onclick="navigate('home')">Back to Home</button>
      </div>

      <div style="display: flex; gap: 24px; justify-content: center; margin-top: 32px; flex-wrap: wrap;">
        <div style="display: flex; align-items: center; gap: 8px; color: var(--text-muted); font-size: 12px;">
          <span style="color: var(--accent); display: flex;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
          </span>
          Dispatched in 1-2 days
        </div>
        <div style="display: flex; align-items: center; gap: 8px; color: var(--text-muted); font-size: 12px;">
          <span style="color: var(--accent); display: flex;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </span>
          Order tracked & secured
        </div>
      </div>

    </div>
  `;

  // Start Canvas Confetti Particles Animation
  initConfettiCanvas();
}

function initConfettiCanvas() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // Window Resize Listener
  const handleResize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener("resize", handleResize);

  const particles = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: -20,
    size: Math.random() * 6 + 3,
    speed: Math.random() * 3 + 1.5,
    color: [COLORS.accent, "#fff", COLORS.accentLight, "#e0c898"][Math.floor(Math.random() * 4)],
    wobble: Math.random() * 3,
    wobbleOffset: Math.random() * Math.PI * 2
  }));

  let animFrameId;
  let tick = 0;
  
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    tick++;
    
    particles.forEach(p => {
      p.y += p.speed;
      p.x += Math.sin(tick * 0.02 + p.wobbleOffset) * p.wobble;
      
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      
      // recycle particles falling offscreen
      if (p.y > canvas.height) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    });
    
    animFrameId = requestAnimationFrame(animate);
  };
  
  animate();

  // Cancel Animation after 5 seconds to free system CPU loop resources
  setTimeout(() => {
    cancelAnimationFrame(animFrameId);
    window.removeEventListener("resize", handleResize);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 5000);
}

// ─── PAGE 7: OUR PHILOSOPHY (ABOUT) ──────────────────────────────────────────

function renderAboutPage() {
  const container = document.getElementById("page-about");

  container.innerHTML = `
    <div style="padding-top: 88px; min-height: 100vh;">
      <!-- Hero -->
      <div style="position: relative; height: 500px; overflow: hidden;">
        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=90" alt="About" style="width: 100%; height: 100%; object-fit: cover;" />
        <div style="position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.8));"></div>
        <div style="position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; padding: 0 48px; max-width: 1200px; margin: 0 auto; width: 100%;">
          <div class="section-label" style="margin-bottom: 16px;">Our Story</div>
          <h1 style="font-size: clamp(40px, 7vw, 80px); line-height: 1.1; max-width: 700px;">
            Crafted in India.<br />
            <span style="color: var(--accent); font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 300;">Worn Worldwide.</span>
          </h1>
        </div>
      </div>

      <div style="max-width: 1100px; margin: 0 auto; padding: 80px 32px;">
        <!-- Mission details -->
        <div class="split-grid" style="margin-bottom: 96px;">
          <div style="animation: fadeUp 0.6s both;">
            <div class="section-label" style="margin-bottom: 16px;">The Beginning</div>
            <h2 style="font-size: clamp(28px, 4vw, 44px); margin-bottom: 24px;">Born from a Frustration</h2>
            <p style="color: var(--text-muted); font-size: 16px; line-height: 1.8; margin-bottom: 16px;">
              In 2019, our founders Karan and Nisha were tired of the same choice: pay ₹15,000 for a foreign brand or settle for fast fashion that falls apart after three washes.
            </p>
            <p style="color: var(--text-muted); font-size: 16px; line-height: 1.8; margin-bottom: 16px;">
              They started NOIR with one question: what if premium materials, thoughtful design, and honest pricing could coexist? What if luxury wasn't about the logo?
            </p>
            <p style="color: var(--text-muted); font-size: 16px; line-height: 1.8;">
              Today, NOIR is worn by architects in Bandra, musicians in Bangalore, and creatives across the world. We've never compromised on material. We never will.
            </p>
          </div>
          <div style="position: relative;">
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=90" alt="Founders" style="width: 100%; aspect-ratio: 4/5; object-fit: cover; border-radius: 10px;" />
          </div>
        </div>

        <!-- Brand Values cards -->
        <div style="margin-bottom: 96px;">
          <div style="text-align: center; margin-bottom: 56px;">
            <div class="section-label section-label-center" style="margin-bottom: 12px;">What Drives Us</div>
            <h2 style="font-size: clamp(28px, 4vw, 44px);">Our Values</h2>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px;">
            ${[
              { title: "Quality First", desc: "Every fabric goes through 12-point quality checks. We reject 30% of sourced materials. That's the NOIR standard.", icon: "✦" },
              { title: "Honest Pricing", desc: "We charge what it costs to make something great, plus a fair margin. No artificial markups. No fake discounts.", icon: "◈" },
              { title: "Made in India", desc: "Every piece is crafted by skilled artisans in our Mumbai and Tirupur facilities. We pay living wages, always.", icon: "◉" },
              { title: "Timeless Design", desc: "We don't chase trends. Our pieces are designed to be worn for years, not just for this season.", icon: "◇" },
            ].map((v, i) => `
              <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 28px; animation: fadeUp 0.6s ${i * 0.1}s both;">
                <div style="font-family: 'Syne', sans-serif; font-size: 28px; color: var(--accent); margin-bottom: 16px;">${v.icon}</div>
                <h3 style="font-family: 'Syne', sans-serif; font-size: 18px; margin-bottom: 12px;">${v.title}</h3>
                <p style="color: var(--text-muted); font-size: 14px; line-height: 1.7;">${v.desc}</p>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Core metrics in copper banner -->
        <div style="background: var(--accent); border-radius: 16px; padding: 56px 40px;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 32px; text-align: center;">
            ${[["10K+", "Happy Customers"], ["6", "Years of Craft"], ["200+", "Products Designed"], ["4.8★", "Average Rating"]].map(([num, label]) => `
              <div>
                <div style="font-family: 'Cormorant Garamond', serif; font-size: 52px; font-weight: 400; color: var(--bg); line-height: 1;">${num}</div>
                <div style="font-size: 13px; color: rgba(10,10,10,0.6); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 8px; font-family: 'Syne', sans-serif; font-weight: 600;">${label}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div style="text-align: center; margin-top: 64px;">
          <button class="btn-primary" onclick="navigate('shop')">
            Shop the Collection
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 6px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

// ─── PAGE 8: GET IN TOUCH (CONTACT) ──────────────────────────────────────────

let contactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  submitted: false,
  loading: false
};

function renderContactPage() {
  const container = document.getElementById("page-contact");

  const renderContent = () => {
    container.innerHTML = `
      <div style="padding-top: 88px; min-height: 100vh;">
        <div style="max-width: 1100px; margin: 0 auto; padding: 64px 32px;">
          
          <div style="margin-bottom: 56px; text-align: center;">
            <div class="section-label section-label-center" style="margin-bottom: 12px;">Get In Touch</div>
            <h1 style="font-size: clamp(36px, 6vw, 64px); margin-bottom: 16px;">We'd Love to Hear From You</h1>
            <p style="color: var(--text-muted); font-size: 16px; max-width: 480px; margin: 0 auto;">
              Questions, collaborations, feedback, or just want to say hi—we're here.
            </p>
          </div>

          <div class="split-grid" style="align-items: start;">
            <!-- Left Info Panel -->
            <div>
              ${[
                { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`, label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}` },
                { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`, label: "Address", value: BRAND.address },
                { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`, label: "Phone", value: BRAND.phone, href: `tel:${BRAND.phone}` },
              ].map(({ icon, label, value, href }) => `
                <div style="display: flex; gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--border);">
                  <div style="width: 44px; height: 44px; background: rgba(200,169,110,0.1); border: 1px solid rgba(200,169,110,0.2); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: var(--accent); flex-shrink: 0;">
                    ${icon}
                  </div>
                  <div>
                    <p style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); margin-bottom: 4px;">${label}</p>
                    ${href ? `
                      <a href="${href}" class="contact-link" style="color: var(--text); font-size: 15px; text-decoration: none; transition: color 0.2s;">${value}</a>
                    ` : `
                      <p style="color: var(--text); font-size: 15px;">${value}</p>
                    `}
                  </div>
                </div>
              `).join("")}

              <div style="margin-top: 32px; padding: 24px; background: var(--surface); border-radius: 10px; border: 1px solid var(--border);">
                <p style="font-family: 'Syne', sans-serif; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); margin-bottom: 8px;">Response Time</p>
                <p style="color: var(--text); font-size: 15px;">We respond within <span style="color: var(--accent); font-weight: 600;">24 hours</span> on business days (Mon–Sat).</p>
              </div>
            </div>

            <!-- Right Interactive Form -->
            <div id="contact-form-section-wrapper">
              ${contactFormState.submitted ? `
                <div style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 48px; text-align: center; animation: fadeUp 0.5s both;">
                  <div style="font-size: 48px; margin-bottom: 24px;">✉️</div>
                  <h3 style="font-family: 'Syne', sans-serif; font-size: 24px; margin-bottom: 12px;">Message Received!</h3>
                  <p style="color: var(--text-muted); font-size: 15px;">We'll get back to you within 24 hours. Check your inbox for a confirmation.</p>
                </div>
              ` : `
                <form id="contact-interactive-form" style="background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 32px; display: flex; flex-direction: column; gap: 16px;">
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;" class="split-grid">
                    <div>
                      <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">Name *</label>
                      <input placeholder="Your name" id="contact-name" value="${contactFormState.name}" required />
                    </div>
                    <div>
                      <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">Email *</label>
                      <input type="email" placeholder="you@example.com" id="contact-email" value="${contactFormState.email}" required />
                    </div>
                  </div>
                  <div>
                    <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">Subject</label>
                    <input placeholder="Order issue, Collaboration, Feedback..." id="contact-subject" value="${contactFormState.subject}" />
                  </div>
                  <div>
                    <label style="display: block; font-size: 12px; font-family: 'Syne', sans-serif; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px;">Message *</label>
                    <textarea placeholder="Tell us everything..." rows="6" id="contact-message" required style="resize: vertical;">${contactFormState.message}</textarea>
                  </div>
                  <button type="submit" class="btn-primary" style="justify-content: center; padding: 15px 32px;" id="contact-submit-btn" ${contactFormState.loading ? "disabled" : ""}>
                    ${contactFormState.loading ? `
                      <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 0.8s linear infinite; margin-right: 8px;"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                      Sending...
                    ` : `
                      Send Message
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 6px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    `}
                  </button>
                </form>
              `}
            </div>
          </div>

        </div>
      </div>
    `;

    // Attach contact form listener
    const cForm = document.getElementById("contact-interactive-form");
    if (cForm) {
      cForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        contactFormState.name = document.getElementById("contact-name").value;
        contactFormState.email = document.getElementById("contact-email").value;
        contactFormState.subject = document.getElementById("contact-subject").value;
        contactFormState.message = document.getElementById("contact-message").value;

        contactFormState.loading = true;
        renderContent();

        setTimeout(() => {
          contactFormState.loading = false;
          contactFormState.submitted = true;
          
          // reset inputs
          contactFormState.name = "";
          contactFormState.email = "";
          contactFormState.subject = "";
          contactFormState.message = "";
          
          renderContent();
          showNotification("Message sent successfully!");
        }, 1500);
      });
    }

    // Attach link hover effects
    document.querySelectorAll(".contact-link").forEach(link => {
      link.addEventListener("mouseenter", () => link.style.color = COLORS.accent);
      link.addEventListener("mouseleave", () => link.style.color = "var(--text)");
    });
  };

  // Reset form status on load
  contactFormState.submitted = false;
  contactFormState.loading = false;
  
  renderContent();
}

// ─── INITIALIZATION ON DOCUMENT LOAD ─────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});
