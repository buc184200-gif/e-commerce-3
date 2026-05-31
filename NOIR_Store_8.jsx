
import { useState, useEffect, useContext, createContext, useRef, useCallback } from "react";

// ─── CONSTANTS & DATA ────────────────────────────────────────────────────────

const RAZORPAY_KEY_ID = "rzp_test_REPLACE_WITH_YOUR_KEY"; // ← Replace with your Razorpay Key ID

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

const STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh","Chandigarh","Puducherry"];

// ─── CONTEXT ─────────────────────────────────────────────────────────────────

const AppContext = createContext(null);

function useApp() { return useContext(AppContext); }

function AppProvider({ children }) {
  const [page, setPage] = useState("home");
  const [pageParams, setPageParams] = useState({});
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("noir_cart") || "[]"); } catch { return []; }
  });
  const [orders, setOrders] = useState(() => {
    try { return JSON.parse(localStorage.getItem("noir_orders") || "[]"); } catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem("noir_wishlist") || "[]"); } catch { return []; }
  });
  const [notification, setNotification] = useState(null);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => { localStorage.setItem("noir_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("noir_orders", JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem("noir_wishlist", JSON.stringify(wishlist)); }, [wishlist]);

  const navigate = useCallback((p, params = {}) => {
    setPage(p); setPageParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const showNotification = useCallback((msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const addToCart = useCallback((product, size, color, qty = 1) => {
    setCart(prev => {
      const key = `${product.id}-${size}-${color}`;
      const existing = prev.find(i => i.key === key);
      if (existing) {
        return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { key, productId: product.id, name: product.name, price: product.price, image: product.images[0], size, color, colorName: product.colorNames[product.colors.indexOf(color)] || color, qty }];
    });
    showNotification(`${product.name} added to cart!`);
  }, [showNotification]);

  const removeFromCart = useCallback((key) => {
    setCart(prev => prev.filter(i => i.key !== key));
  }, []);

  const updateQty = useCallback((key, delta) => {
    setCart(prev => prev.map(i => i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i).filter(i => i.qty > 0));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const toggleWishlist = useCallback((pid) => {
    setWishlist(prev => prev.includes(pid) ? prev.filter(i => i !== pid) : [...prev, pid]);
  }, []);

  const saveOrder = useCallback((order) => {
    const fullOrder = { ...order, id: `ORD-${Date.now()}`, createdAt: new Date().toISOString(), status: "confirmed" };
    setOrders(prev => [fullOrder, ...prev]);
    setLastOrder(fullOrder);
    return fullOrder;
  }, []);

  return (
    <AppContext.Provider value={{ page, pageParams, navigate, cart, cartOpen, setCartOpen, cartCount, cartTotal, addToCart, removeFromCart, updateQty, clearCart, wishlist, toggleWishlist, notification, showNotification, orders, saveOrder, lastOrder, setLastOrder }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }

  body {
    background: ${COLORS.bg};
    color: ${COLORS.text};
    font-family: 'Inter', sans-serif;
    font-weight: 300;
    line-height: 1.6;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.accent}; border-radius: 2px; }

  h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; font-weight: 700; letter-spacing: -0.02em; }

  .serif { font-family: 'Cormorant Garamond', serif; }

  button { cursor: pointer; border: none; outline: none; background: none; font-family: inherit; }

  input, select, textarea {
    font-family: 'Inter', sans-serif;
    background: ${COLORS.surfaceAlt};
    border: 1px solid ${COLORS.border};
    color: ${COLORS.text};
    padding: 14px 16px;
    border-radius: 6px;
    font-size: 14px;
    width: 100%;
    transition: border-color 0.2s;
    outline: none;
  }
  input:focus, select:focus, textarea:focus { border-color: ${COLORS.accent}; }
  input::placeholder { color: ${COLORS.textFaint}; }
  select option { background: ${COLORS.surface}; }

  .btn-primary {
    background: ${COLORS.accent};
    color: ${COLORS.bg};
    padding: 14px 32px;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 13px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border-radius: 4px;
    transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
  }
  .btn-primary:hover { background: ${COLORS.accentLight}; transform: translateY(-2px); box-shadow: 0 8px 32px rgba(200,169,110,0.3); }
  .btn-primary:active { transform: translateY(0); }

  .btn-ghost {
    background: transparent;
    color: ${COLORS.text};
    padding: 13px 28px;
    font-family: 'Syne', sans-serif;
    font-weight: 600;
    font-size: 13px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border: 1px solid ${COLORS.border};
    border-radius: 4px;
    transition: all 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-ghost:hover { border-color: ${COLORS.accent}; color: ${COLORS.accent}; }

  .btn-icon {
    width: 40px; height: 40px;
    display: flex; align-items: center; justify-content: center;
    border-radius: 50%;
    transition: all 0.2s;
    color: ${COLORS.textMuted};
  }
  .btn-icon:hover { color: ${COLORS.text}; background: ${COLORS.surfaceAlt}; }

  @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes slideLeft { from { transform:translateX(100%); } to { transform:translateX(0); } }
  @keyframes slideRight { from { transform:translateX(-100%); } to { transform:translateX(0); } }
  @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

  .fade-up { animation: fadeUp 0.6s cubic-bezier(0.4,0,0.2,1) both; }
  .fade-in { animation: fadeIn 0.4s ease both; }

  .product-card {
    background: ${COLORS.surface};
    border-radius: 8px;
    overflow: hidden;
    transition: transform 0.4s cubic-bezier(0.4,0,0.2,1), box-shadow 0.4s;
    cursor: pointer;
  }
  .product-card:hover { transform: translateY(-8px); box-shadow: 0 24px 48px rgba(0,0,0,0.5); }
  .product-card:hover .card-img { transform: scale(1.06); }

  .card-img { transition: transform 0.6s cubic-bezier(0.4,0,0.2,1); width:100%; height:100%; object-fit:cover; }

  .skeleton { background: linear-gradient(90deg, #1a1a1a 25%, #222 50%, #1a1a1a 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; border-radius: 4px; }

  .tag {
    display: inline-flex; align-items: center;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .tag-new { background: rgba(200,169,110,0.15); color: ${COLORS.accent}; border: 1px solid rgba(200,169,110,0.3); }
  .tag-sale { background: rgba(224,82,82,0.15); color: #e05252; border: 1px solid rgba(224,82,82,0.3); }
  .tag-hot { background: rgba(255,140,0,0.15); color: #ff8c00; border: 1px solid rgba(255,140,0,0.3); }

  .section-label {
    font-family: 'Syne', sans-serif;
    font-size: 11px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: ${COLORS.accent};
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .section-label::before { content: ''; display: block; width: 32px; height: 1px; background: ${COLORS.accent}; }

  .divider { height: 1px; background: ${COLORS.border}; }

  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
  }
  @media (min-width: 769px) {
    .show-mobile { display: none !important; }
  }
`;

// ─── ICONS ────────────────────────────────────────────────────────────────────

const Icon = {
  Cart: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
    </svg>
  ),
  Search: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
    </svg>
  ),
  Heart: ({ filled }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
    </svg>
  ),
  Menu: () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="9" y1="18" x2="21" y2="18"/></svg>
  ),
  X: ({ size = 20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
  ),
  Plus: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Minus: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Arrow: ({ dir = "right" }) => {
    const r = { right: 0, left: 180, up: -90, down: 90 }[dir];
    return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${r}deg)` }}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>;
  },
  Check: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Star: ({ filled }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? COLORS.accent : "none"} stroke={COLORS.accent} strokeWidth="1.5">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  Shield: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Truck: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  Refresh: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>,
  Bag: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>,
  Instagram: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  Twitter: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>,
  Mail: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  Pin: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Spinner: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{animation:"spin 0.8s linear infinite"}}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>,
  Eye: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
};

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar() {
  const { navigate, cartCount, setCartOpen, page } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", page: "home" },
    { label: "Shop", page: "shop" },
    { label: "About", page: "about" },
    { label: "Contact", page: "contact" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate("shop", { search: searchQuery });
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
          padding: 0 32px;
        }
        .navbar.scrolled {
          background: rgba(10,10,10,0.96);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid ${COLORS.border};
          box-shadow: 0 4px 32px rgba(0,0,0,0.4);
        }
        .navbar-inner {
          max-width: 1400px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          height: 72px; gap: 24px;
        }
        .nav-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800; font-size: 28px;
          letter-spacing: 0.25em;
          color: ${COLORS.text};
          cursor: pointer;
          transition: color 0.2s;
        }
        .nav-logo span { color: ${COLORS.accent}; }
        .nav-links { display: flex; gap: 40px; }
        .nav-link {
          font-family: 'Syne', sans-serif;
          font-size: 13px; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: ${COLORS.textMuted};
          cursor: pointer;
          transition: color 0.2s;
          position: relative; padding-bottom: 4px;
        }
        .nav-link::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 1px; background: ${COLORS.accent};
          transition: width 0.3s;
        }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .nav-link:hover, .nav-link.active { color: ${COLORS.text}; }
        .nav-actions { display: flex; align-items: center; gap: 8px; }
        .cart-btn {
          position: relative; width: 44px; height: 44px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%; cursor: pointer;
          color: ${COLORS.text}; transition: all 0.2s;
        }
        .cart-btn:hover { background: ${COLORS.surfaceAlt}; }
        .cart-badge {
          position: absolute; top: 4px; right: 4px;
          width: 18px; height: 18px;
          background: ${COLORS.accent}; color: ${COLORS.bg};
          border-radius: 50%; font-size: 10px; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif;
        }
        .search-overlay {
          position: fixed; inset: 0; z-index: 200;
          background: rgba(0,0,0,0.9); backdrop-filter: blur(8px);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          animation: fadeIn 0.2s ease;
        }
        .search-input-wrap {
          width: min(640px, 90vw);
          border-bottom: 2px solid ${COLORS.accent};
          display: flex; align-items: center; gap: 16px;
          padding-bottom: 8px;
        }
        .search-input-wrap input {
          background: transparent; border: none; font-size: 28px;
          font-family: 'Syne', sans-serif; font-weight: 600;
          padding: 8px 0; flex: 1;
        }
        .mobile-menu {
          position: fixed; inset: 0; z-index: 150;
          background: ${COLORS.bg};
          animation: slideRight 0.3s cubic-bezier(0.4,0,0.2,1);
          display: flex; flex-direction: column;
          padding: 24px;
        }
        @media (max-width: 768px) {
          .navbar { padding: 0 20px; }
          .nav-links { display: none; }
        }
      `}</style>

      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="navbar-inner">
          <div className="nav-logo" onClick={() => navigate("home")}>
            NO<span>I</span>R
          </div>
          <div className="nav-links">
            {navLinks.map(l => (
              <span key={l.page} className={`nav-link${page === l.page ? " active" : ""}`} onClick={() => navigate(l.page)}>
                {l.label}
              </span>
            ))}
          </div>
          <div className="nav-actions">
            <button className="btn-icon" onClick={() => setSearchOpen(true)}><Icon.Search /></button>
            <button className="cart-btn" onClick={() => setCartOpen(true)}>
              <Icon.Cart />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            <button className="btn-icon show-mobile" onClick={() => setMobileOpen(true)}><Icon.Menu /></button>
          </div>
        </div>
      </nav>

      {searchOpen && (
        <div className="search-overlay" onClick={() => setSearchOpen(false)}>
          <form className="search-input-wrap" onClick={e => e.stopPropagation()} onSubmit={handleSearch}>
            <Icon.Search />
            <input autoFocus placeholder="Search products..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            <button type="button" onClick={() => setSearchOpen(false)} style={{ color: COLORS.textMuted }}><Icon.X /></button>
          </form>
          <p style={{ marginTop: 24, color: COLORS.textMuted, fontSize: 13, letterSpacing: "0.1em" }}>PRESS ENTER TO SEARCH</p>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-menu">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48 }}>
            <div className="nav-logo" onClick={() => { navigate("home"); setMobileOpen(false); }}>NO<span style={{ color: COLORS.accent }}>I</span>R</div>
            <button className="btn-icon" onClick={() => setMobileOpen(false)}><Icon.X size={24} /></button>
          </div>
          {navLinks.map((l, i) => (
            <div key={l.page} onClick={() => { navigate(l.page); setMobileOpen(false); }}
              style={{ padding: "20px 0", borderBottom: `1px solid ${COLORS.border}`, fontFamily: "Syne, sans-serif", fontSize: 32, fontWeight: 700, color: COLORS.text, cursor: "pointer", animation: `fadeUp 0.4s ${i * 0.08}s both` }}>
              {l.label}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// ─── CART DRAWER ──────────────────────────────────────────────────────────────

function CartDrawer() {
  const { cart, cartOpen, setCartOpen, cartTotal, removeFromCart, updateQty, navigate } = useApp();

  const shipping = cartTotal > 999 ? 0 : 99;
  const total = cartTotal + shipping;

  return (
    <>
      <style>{`
        .cart-overlay {
          position: fixed; inset: 0; z-index: 300;
          background: rgba(0,0,0,0.7); backdrop-filter: blur(4px);
          animation: fadeIn 0.2s ease;
        }
        .cart-drawer {
          position: fixed; top: 0; right: 0; bottom: 0;
          width: min(440px, 100vw);
          background: ${COLORS.surface};
          border-left: 1px solid ${COLORS.border};
          z-index: 301;
          display: flex; flex-direction: column;
          animation: slideLeft 0.35s cubic-bezier(0.4,0,0.2,1);
        }
        .cart-header {
          padding: 24px;
          border-bottom: 1px solid ${COLORS.border};
          display: flex; justify-content: space-between; align-items: center;
        }
        .cart-items { flex: 1; overflow-y: auto; padding: 16px 24px; }
        .cart-item {
          display: flex; gap: 16px;
          padding: 16px 0; border-bottom: 1px solid ${COLORS.border};
        }
        .cart-footer {
          padding: 24px;
          border-top: 1px solid ${COLORS.border};
        }
        .qty-control {
          display: flex; align-items: center; gap: 12px;
          border: 1px solid ${COLORS.border}; border-radius: 4px;
          padding: 4px 8px;
        }
        .qty-btn {
          width: 24px; height: 24px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 4px; transition: all 0.2s;
          color: ${COLORS.textMuted};
        }
        .qty-btn:hover { color: ${COLORS.text}; background: ${COLORS.surfaceAlt}; }
      `}</style>

      {cartOpen && (
        <>
          <div className="cart-overlay" onClick={() => setCartOpen(false)} />
          <div className="cart-drawer">
            <div className="cart-header">
              <div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, marginBottom: 2 }}>Your Cart</h3>
                <p style={{ color: COLORS.textMuted, fontSize: 13 }}>{cart.length} item{cart.length !== 1 ? "s" : ""}</p>
              </div>
              <button className="btn-icon" onClick={() => setCartOpen(false)}><Icon.X /></button>
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "64px 0", color: COLORS.textMuted }}>
                  <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.3 }}>🛍️</div>
                  <p style={{ fontFamily: "Syne, sans-serif", fontSize: 16, marginBottom: 8 }}>Your cart is empty</p>
                  <p style={{ fontSize: 13 }}>Add some pieces to get started</p>
                  <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => { navigate("shop"); setCartOpen(false); }}>
                    Shop Now <Icon.Arrow />
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.key} className="cart-item">
                    <img src={item.image} alt={item.name} style={{ width: 80, height: 96, objectFit: "cover", borderRadius: 6, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 14, marginBottom: 4, lineHeight: 1.3 }}>{item.name}</p>
                      <p style={{ color: COLORS.textMuted, fontSize: 12, marginBottom: 2 }}>{item.colorName} · Size {item.size}</p>
                      <p style={{ color: COLORS.accent, fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 12 }}>₹{(item.price * item.qty).toLocaleString()}</p>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div className="qty-control">
                          <button className="qty-btn" onClick={() => updateQty(item.key, -1)}><Icon.Minus /></button>
                          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                          <button className="qty-btn" onClick={() => updateQty(item.key, 1)}><Icon.Plus /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.key)} style={{ color: COLORS.textFaint, fontSize: 12, transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = COLORS.danger} onMouseLeave={e => e.target.style.color = COLORS.textFaint}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.textMuted, fontSize: 13, marginBottom: 8 }}>
                    <span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.textMuted, fontSize: 13, marginBottom: 12 }}>
                    <span>Shipping</span><span style={{ color: shipping === 0 ? COLORS.success : COLORS.text }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                  </div>
                  {shipping > 0 && <p style={{ fontSize: 11, color: COLORS.textFaint, marginBottom: 12 }}>Add ₹{(999 - cartTotal).toLocaleString()} more for free shipping</p>}
                  <div className="divider" style={{ marginBottom: 12 }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18 }}>
                    <span>Total</span><span style={{ color: COLORS.accent }}>₹{total.toLocaleString()}</span>
                  </div>
                </div>
                <button className="btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 12 }}
                  onClick={() => { navigate("checkout"); setCartOpen(false); }}>
                  Proceed to Checkout <Icon.Arrow />
                </button>
                <button className="btn-ghost" style={{ width: "100%", justifyContent: "center" }} onClick={() => { navigate("cart"); setCartOpen(false); }}>
                  View Full Cart
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}

// ─── NOTIFICATION TOAST ───────────────────────────────────────────────────────

function NotificationToast() {
  const { notification } = useApp();
  if (!notification) return null;
  const isSuccess = notification.type !== "error";
  return (
    <div style={{
      position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
      zIndex: 400, background: isSuccess ? COLORS.success : COLORS.danger,
      color: "#fff", padding: "12px 24px", borderRadius: 8,
      fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 13,
      display: "flex", alignItems: "center", gap: 10,
      boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      animation: "fadeUp 0.3s cubic-bezier(0.4,0,0.2,1)",
      whiteSpace: "nowrap", maxWidth: "calc(100vw - 32px)",
    }}>
      {isSuccess ? <Icon.Check /> : <Icon.X />}
      {notification.msg}
    </div>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────

function ProductCard({ product, delay = 0 }) {
  const { navigate, toggleWishlist, wishlist, addToCart, showNotification } = useApp();
  const isWishlisted = wishlist.includes(product.id);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, "M", product.colors[0]);
  };

  return (
    <div className="product-card" style={{ animation: `fadeUp 0.6s ${delay}s both` }}
      onClick={() => navigate("product", { id: product.id })}>
      <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3/4" }}>
        <img className="card-img" src={product.images[0]} alt={product.name} loading="lazy" />
        <div style={{
          position: "absolute", top: 12, left: 12, display: "flex", flexDirection: "column", gap: 6
        }}>
          {product.tags.includes("new") && <span className="tag tag-new">New</span>}
          {discount >= 20 && <span className="tag tag-sale">-{discount}%</span>}
          {product.tags.includes("bestseller") && <span className="tag tag-hot">Hot</span>}
        </div>
        <button onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
          style={{
            position: "absolute", top: 12, right: 12, width: 36, height: 36,
            background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)",
            borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            color: isWishlisted ? COLORS.accent : COLORS.textMuted, transition: "all 0.2s",
          }}>
          <Icon.Heart filled={isWishlisted} />
        </button>
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          padding: 16, background: "linear-gradient(transparent, rgba(0,0,0,0.9))",
          transform: "translateY(100%)", transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
        }} className="card-overlay">
          <button className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "10px 16px", fontSize: 12 }} onClick={handleQuickAdd}>
            Quick Add to Cart
          </button>
        </div>
      </div>
      <div style={{ padding: "16px 12px" }}>
        <p style={{ fontSize: 11, color: COLORS.textMuted, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{product.category}</p>
        <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 15, marginBottom: 8, lineHeight: 1.3 }}>{product.name}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <div style={{ display: "flex", gap: 2 }}>
            {[1,2,3,4,5].map(s => <Icon.Star key={s} filled={s <= Math.round(product.rating)} />)}
          </div>
          <span style={{ fontSize: 11, color: COLORS.textMuted }}>({product.reviews})</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 17, color: COLORS.accent }}>₹{product.price.toLocaleString()}</span>
          <span style={{ fontSize: 13, color: COLORS.textFaint, textDecoration: "line-through" }}>₹{product.originalPrice.toLocaleString()}</span>
        </div>
      </div>
      <style>{`.product-card:hover .card-overlay { transform: translateY(0) !important; }`}</style>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  const { navigate } = useApp();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.includes("@")) { setSubscribed(true); setEmail(""); }
  };

  return (
    <footer style={{ background: COLORS.surface, borderTop: `1px solid ${COLORS.border}`, padding: "64px 32px 32px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 48, marginBottom: 64 }}>
          <div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 28, letterSpacing: "0.25em", marginBottom: 16 }}>
              NO<span style={{ color: COLORS.accent }}>I</span>R
            </div>
            <p style={{ color: COLORS.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>
              Premium streetwear for those who move differently. Every piece tells a story of craft and intention.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {[Icon.Instagram, Icon.Twitter, Icon.Mail].map((I, i) => (
                <div key={i} style={{ width: 38, height: 38, background: COLORS.surfaceAlt, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.textMuted, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = COLORS.accent; e.currentTarget.style.color = COLORS.bg; }}
                  onMouseLeave={e => { e.currentTarget.style.background = COLORS.surfaceAlt; e.currentTarget.style.color = COLORS.textMuted; }}>
                  <I />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>Shop</h4>
            {["New Arrivals", "Best Sellers", "T-Shirts", "Pants", "Jackets", "Hoodies"].map(l => (
              <div key={l} onClick={() => navigate("shop", { category: l })}
                style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = COLORS.accent}
                onMouseLeave={e => e.target.style.color = COLORS.textMuted}>{l}</div>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>Info</h4>
            {["About Us", "Contact", "Size Guide", "Shipping Policy", "Returns & Exchanges", "Privacy Policy"].map(l => (
              <div key={l} style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onClick={() => navigate(l === "About Us" ? "about" : l === "Contact" ? "contact" : "home")}
                onMouseEnter={e => e.target.style.color = COLORS.accent}
                onMouseLeave={e => e.target.style.color = COLORS.textMuted}>{l}</div>
            ))}
          </div>

          <div>
            <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>Newsletter</h4>
            <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 16, lineHeight: 1.6 }}>Get early access to drops, style edits, and exclusive offers.</p>
            {subscribed ? (
              <div style={{ color: COLORS.success, display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}><Icon.Check /> You're on the list!</div>
            ) : (
              <form onSubmit={handleSubscribe}>
                <input placeholder="Your email address" type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ marginBottom: 10 }} />
                <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "12px 16px" }}>Subscribe</button>
              </form>
            )}
          </div>
        </div>

        <div className="divider" style={{ marginBottom: 24 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ color: COLORS.textFaint, fontSize: 12 }}>© 2025 NOIR. All rights reserved. Made with care in India.</p>
          <div style={{ display: "flex", gap: 8 }}>
            {["UPI", "Visa", "Mastercard", "Razorpay"].map(p => (
              <span key={p} style={{ padding: "4px 10px", background: COLORS.surfaceAlt, borderRadius: 4, fontSize: 10, color: COLORS.textMuted, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.05em" }}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: HOME
// ═══════════════════════════════════════════════════════════════════════════════

function HomePage() {
  const { navigate } = useApp();
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    { title: "Wear the Dark.", sub: "Own the Light.", badge: "New Collection 2025", bg: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=90" },
    { title: "Crafted for", sub: "The Bold.", badge: "Premium Streetwear", bg: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=90" },
    { title: "Luxury", sub: "Redefined.", badge: "Limited Edition Drops", bg: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&q=90" },
  ];

  useEffect(() => {
    const t = setInterval(() => setHeroSlide(p => (p + 1) % heroSlides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const featured = PRODUCTS.filter(p => p.featured).slice(0, 4);
  const newArrivals = PRODUCTS.filter(p => p.newArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter(p => p.bestSeller).slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
        {heroSlides.map((slide, i) => (
          <div key={i} style={{
            position: "absolute", inset: 0,
            opacity: heroSlide === i ? 1 : 0,
            transition: "opacity 1.2s cubic-bezier(0.4,0,0.2,1)",
            backgroundImage: `url(${slide.bg})`,
            backgroundSize: "cover", backgroundPosition: "center",
          }}>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.5) 100%)" }} />
          </div>
        ))}

        <div style={{ position: "relative", zIndex: 10, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 48px", maxWidth: 900 }}>
          <div key={heroSlide} style={{ animation: "fadeUp 0.8s cubic-bezier(0.4,0,0.2,1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <div style={{ width: 40, height: 1, background: COLORS.accent }} />
              <span style={{ fontFamily: "Syne, sans-serif", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: COLORS.accent }}>
                {heroSlides[heroSlide].badge}
              </span>
            </div>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 400, fontSize: "clamp(56px, 10vw, 110px)", lineHeight: 0.95, marginBottom: 8, letterSpacing: "-0.02em" }}>
              {heroSlides[heroSlide].title}
            </h1>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontWeight: 300, fontStyle: "italic", fontSize: "clamp(56px, 10vw, 110px)", lineHeight: 0.95, marginBottom: 40, letterSpacing: "-0.02em", color: COLORS.accent }}>
              {heroSlides[heroSlide].sub}
            </h1>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={() => navigate("shop")} style={{ fontSize: 13 }}>
                Explore Collection <Icon.Arrow />
              </button>
              <button className="btn-ghost" onClick={() => navigate("about")}>
                Our Story
              </button>
            </div>
          </div>
        </div>

        {/* Slide dots */}
        <div style={{ position: "absolute", bottom: 40, left: 48, display: "flex", gap: 8, zIndex: 10 }}>
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => setHeroSlide(i)} style={{
              width: heroSlide === i ? 32 : 8, height: 3, borderRadius: 2,
              background: heroSlide === i ? COLORS.accent : "rgba(255,255,255,0.3)",
              transition: "all 0.4s", cursor: "pointer",
            }} />
          ))}
        </div>

        {/* Scroll hint */}
        <div style={{ position: "absolute", bottom: 40, right: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 10, opacity: 0.5 }}>
          <div style={{ width: 1, height: 60, background: COLORS.text, transformOrigin: "top", animation: "fadeIn 2s infinite alternate" }} />
          <span style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", transform: "rotate(90deg)", whiteSpace: "nowrap" }}>Scroll</span>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: COLORS.accent, padding: "20px 32px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", justifyContent: "center", gap: "clamp(32px, 6vw, 80px)", flexWrap: "wrap" }}>
          {[["10,000+", "Happy Customers"], ["320 GSM", "Premium Fabric"], ["Free Ship", "Orders ₹999+"], ["Easy Returns", "7-Day Policy"]].map(([val, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, color: COLORS.bg, letterSpacing: "-0.02em" }}>{val}</div>
              <div style={{ fontSize: 11, color: "rgba(10,10,10,0.6)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{ padding: "96px 32px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div className="section-label" style={{ marginBottom: 12 }}>Curated Selection</div>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>Featured Pieces</h2>
            </div>
            <button className="btn-ghost" onClick={() => navigate("shop")}>View All <Icon.Arrow /></button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {featured.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 0.1} />)}
          </div>
        </div>
      </section>

      {/* STORY BANNER */}
      <section style={{ background: COLORS.surface, padding: "96px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div style={{ animation: "fadeUp 0.8s both" }}>
            <div className="section-label" style={{ marginBottom: 16 }}>Our Philosophy</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", marginBottom: 24, lineHeight: 1.2 }}>
              Clothes That<br />
              <span style={{ color: COLORS.accent, fontStyle: "italic", fontFamily: "Cormorant Garamond, serif", fontWeight: 400 }}>Speak Without Words</span>
            </h2>
            <p style={{ color: COLORS.textMuted, fontSize: 16, lineHeight: 1.8, marginBottom: 24 }}>
              NOIR was born from a simple belief: that premium quality shouldn't require a premium price that prices out the majority. Every stitch, every fabric choice, every silhouette is deliberate.
            </p>
            <p style={{ color: COLORS.textMuted, fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
              We source the finest fabrics directly—320 GSM French terry, Japanese ripstop nylon, Italian linen blends—and cut out the middleman so you get luxury at a price that feels honest.
            </p>
            <button className="btn-primary" onClick={() => navigate("about")}>Read Our Story <Icon.Arrow /></button>
          </div>
          <div style={{ position: "relative", height: 520 }}>
            <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=90" alt="Brand story" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 8 }} />
            <div style={{
              position: "absolute", bottom: 32, left: -24,
              background: COLORS.bg, border: `1px solid ${COLORS.border}`,
              padding: "20px 28px", borderRadius: 8, boxShadow: "0 16px 48px rgba(0,0,0,0.6)"
            }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 32, color: COLORS.accent }}>2019</div>
              <div style={{ color: COLORS.textMuted, fontSize: 13 }}>Founded in Mumbai</div>
            </div>
          </div>
        </div>
        <style>{`@media (max-width: 768px) { .story-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* NEW ARRIVALS */}
      <section style={{ padding: "96px 32px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-label" style={{ justifyContent: "center", marginBottom: 12 }}>Just Dropped</div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>New Arrivals</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {newArrivals.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 0.1} />)}
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section style={{ background: COLORS.surface, padding: "96px 32px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div className="section-label" style={{ marginBottom: 12 }}>Community Picks</div>
              <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>Best Sellers</h2>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {bestSellers.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 0.1} />)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "96px 32px", background: COLORS.bg }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-label" style={{ justifyContent: "center", marginBottom: 12 }}>Real Reviews</div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>What They're Saying</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} style={{
                background: COLORS.surface, border: `1px solid ${COLORS.border}`,
                borderRadius: 12, padding: 28,
                animation: `fadeUp 0.6s ${i * 0.1}s both`,
              }}>
                <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
                  {[1,2,3,4,5].map(s => <Icon.Star key={s} filled />)}
                </div>
                <p style={{ color: COLORS.textMuted, fontSize: 15, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic", fontFamily: "Cormorant Garamond, serif", fontSize: 17 }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, background: COLORS.accent, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontWeight: 700, color: COLORS.bg, fontSize: 13 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                    <div style={{ color: COLORS.textMuted, fontSize: 12 }}>{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={{ background: COLORS.accent, padding: "80px 32px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 400, color: COLORS.bg, marginBottom: 16, lineHeight: 1.2 }}>
            Get First Access to<br />Every Drop
          </h2>
          <p style={{ color: "rgba(10,10,10,0.6)", fontSize: 15, marginBottom: 32 }}>Join 10,000+ members who get early access, exclusive offers, and style inspiration.</p>
          <form onSubmit={e => e.preventDefault()} style={{ display: "flex", gap: 12, maxWidth: 480, margin: "0 auto", flexWrap: "wrap" }}>
            <input placeholder="Enter your email" type="email" style={{ flex: 1, minWidth: 200, background: "rgba(255,255,255,0.2)", border: "1px solid rgba(10,10,10,0.2)", color: COLORS.bg }} />
            <button type="submit" style={{ background: COLORS.bg, color: COLORS.text, padding: "14px 28px", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 4, whiteSpace: "nowrap", transition: "all 0.2s" }}
              onMouseEnter={e => e.target.style.background = COLORS.surface}
              onMouseLeave={e => e.target.style.background = COLORS.bg}>
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: SHOP
// ═══════════════════════════════════════════════════════════════════════════════

function ShopPage() {
  const { pageParams } = useApp();
  const [search, setSearch] = useState(pageParams.search || "");
  const [selectedCategory, setSelectedCategory] = useState(pageParams.category || "All");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [filterOpen, setFilterOpen] = useState(false);

  const categories = ["All", ...new Set(PRODUCTS.map(p => p.category))];

  const filtered = PRODUCTS
    .filter(p => selectedCategory === "All" || p.category === selectedCategory)
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()))
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return b.newArrival - a.newArrival;
      return 0;
    });

  return (
    <div style={{ paddingTop: 88, minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: COLORS.surface, padding: "48px 32px", borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div className="section-label" style={{ marginBottom: 12 }}>Explore</div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", marginBottom: 8 }}>The Collection</h1>
          <p style={{ color: COLORS.textMuted, fontSize: 15 }}>{filtered.length} pieces available</p>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 32px" }}>
        {/* Filter Bar */}
        <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap", alignItems: "center" }}>
          {/* Search */}
          <div style={{ position: "relative", flex: "1 1 200px" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.textMuted }}>
              <Icon.Search />
            </span>
            <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 40 }} />
          </div>

          {/* Category pills */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "8px 16px", borderRadius: 20, fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600,
                  letterSpacing: "0.08em", textTransform: "uppercase", transition: "all 0.2s",
                  background: selectedCategory === cat ? COLORS.accent : COLORS.surface,
                  color: selectedCategory === cat ? COLORS.bg : COLORS.textMuted,
                  border: `1px solid ${selectedCategory === cat ? COLORS.accent : COLORS.border}`,
                  cursor: "pointer",
                }}>
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: "auto", flex: "0 0 auto" }}>
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low–High</option>
            <option value="price-desc">Price: High–Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "96px 0", color: COLORS.textMuted }}>
            <p style={{ fontFamily: "Syne, sans-serif", fontSize: 20, marginBottom: 8 }}>No products found</p>
            <p>Try adjusting your filters</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 0.05} />)}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: PRODUCT DETAIL
// ═══════════════════════════════════════════════════════════════════════════════

function ProductPage() {
  const { pageParams, navigate, addToCart, toggleWishlist, wishlist } = useApp();
  const product = PRODUCTS.find(p => p.id === pageParams.id);

  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [tab, setTab] = useState("description");

  const isWishlisted = wishlist.includes(product?.id);

  if (!product) return (
    <div style={{ paddingTop: 120, textAlign: "center", padding: "120px 32px" }}>
      <h2>Product not found</h2>
      <button className="btn-primary" style={{ marginTop: 24 }} onClick={() => navigate("shop")}>Back to Shop</button>
    </div>
  );

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addToCart(product, selectedSize, product.colors[selectedColor], qty);
  };

  const handleBuyNow = () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addToCart(product, selectedSize, product.colors[selectedColor], qty);
    navigate("checkout");
  };

  return (
    <div style={{ paddingTop: 88, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 32px" }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32, color: COLORS.textMuted, fontSize: 13 }}>
          <span style={{ cursor: "pointer", transition: "color 0.2s" }} onClick={() => navigate("home")} onMouseEnter={e => e.target.style.color = COLORS.text} onMouseLeave={e => e.target.style.color = COLORS.textMuted}>Home</span>
          <span>/</span>
          <span style={{ cursor: "pointer", transition: "color 0.2s" }} onClick={() => navigate("shop")} onMouseEnter={e => e.target.style.color = COLORS.text} onMouseLeave={e => e.target.style.color = COLORS.textMuted}>Shop</span>
          <span>/</span>
          <span style={{ color: COLORS.text }}>{product.name}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
          {/* Image Gallery */}
          <div style={{ display: "flex", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {product.images.map((img, i) => (
                <div key={i} onClick={() => setSelectedImg(i)} style={{
                  width: 72, height: 88, overflow: "hidden", borderRadius: 6, cursor: "pointer",
                  border: `2px solid ${selectedImg === i ? COLORS.accent : COLORS.border}`,
                  transition: "border-color 0.2s", flexShrink: 0,
                }}>
                  <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              ))}
            </div>
            <div style={{ flex: 1, position: "relative", overflow: "hidden", borderRadius: 10 }}>
              <img key={selectedImg} src={product.images[selectedImg]} alt={product.name}
                style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", animation: "fadeIn 0.3s ease" }} />
              {discount >= 20 && (
                <div style={{ position: "absolute", top: 16, left: 16, background: COLORS.danger, color: "#fff", padding: "6px 14px", borderRadius: 4, fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13 }}>
                  -{discount}%
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div style={{ animation: "fadeUp 0.6s both" }}>
            <div style={{ marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: COLORS.textMuted, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: "Syne, sans-serif" }}>{product.category}</span>
            </div>
            <h1 style={{ fontSize: "clamp(24px, 4vw, 40px)", marginBottom: 16, lineHeight: 1.2 }}>{product.name}</h1>

            {/* Rating */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <div style={{ display: "flex", gap: 3 }}>
                {[1,2,3,4,5].map(s => <Icon.Star key={s} filled={s <= Math.round(product.rating)} />)}
              </div>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 15 }}>{product.rating}</span>
              <span style={{ color: COLORS.textMuted, fontSize: 13 }}>({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32, padding: "20px 0", borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}` }}>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 36, color: COLORS.accent }}>₹{product.price.toLocaleString()}</span>
              <div>
                <div style={{ textDecoration: "line-through", color: COLORS.textFaint, fontSize: 16 }}>₹{product.originalPrice.toLocaleString()}</div>
                <div style={{ color: COLORS.success, fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600 }}>You save ₹{(product.originalPrice - product.price).toLocaleString()}</div>
              </div>
            </div>

            {/* Color */}
            <div style={{ marginBottom: 24 }}>
              <p style={{ fontFamily: "Syne, sans-serif", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12, color: COLORS.textMuted }}>
                Color: <span style={{ color: COLORS.text }}>{product.colorNames[selectedColor]}</span>
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                {product.colors.map((c, i) => (
                  <button key={i} onClick={() => setSelectedColor(i)} style={{
                    width: 36, height: 36, borderRadius: "50%", background: c,
                    border: `3px solid ${selectedColor === i ? COLORS.accent : "transparent"}`,
                    outline: selectedColor === i ? `2px solid ${COLORS.accent}` : "none",
                    outlineOffset: 2, cursor: "pointer", transition: "all 0.2s",
                  }} />
                ))}
              </div>
            </div>

            {/* Size */}
            <div style={{ marginBottom: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <p style={{ fontFamily: "Syne, sans-serif", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted }}>
                  Size: {selectedSize && <span style={{ color: COLORS.text }}>{selectedSize}</span>}
                </p>
                <span style={{ fontSize: 12, color: COLORS.accent, cursor: "pointer" }}>Size Guide</span>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {product.sizes.map(s => (
                  <button key={s} onClick={() => { setSelectedSize(s); setSizeError(false); }}
                    style={{
                      width: 52, height: 52, borderRadius: 6, cursor: "pointer", transition: "all 0.2s",
                      fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 13,
                      background: selectedSize === s ? COLORS.accent : "transparent",
                      color: selectedSize === s ? COLORS.bg : COLORS.textMuted,
                      border: `1px solid ${selectedSize === s ? COLORS.accent : sizeError ? COLORS.danger : COLORS.border}`,
                    }}>
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && <p style={{ color: COLORS.danger, fontSize: 12, marginTop: 8 }}>Please select a size</p>}
            </div>

            {/* Qty + Buttons */}
            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", border: `1px solid ${COLORS.border}`, borderRadius: 6, overflow: "hidden" }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 44, height: 52, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.textMuted, transition: "all 0.2s", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceAlt}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <Icon.Minus />
                </button>
                <span style={{ width: 44, textAlign: "center", fontFamily: "Syne, sans-serif", fontWeight: 700 }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{ width: 44, height: 52, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.textMuted, transition: "all 0.2s", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceAlt}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <Icon.Plus />
                </button>
              </div>
              <button className="btn-primary" style={{ flex: 1, justifyContent: "center", minWidth: 140 }} onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button style={{ width: 52, height: 52, border: `1px solid ${COLORS.border}`, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: isWishlisted ? COLORS.accent : COLORS.textMuted, transition: "all 0.2s", cursor: "pointer" }}
                onClick={() => toggleWishlist(product.id)}
                onMouseEnter={e => e.currentTarget.style.borderColor = COLORS.accent}
                onMouseLeave={e => e.currentTarget.style.borderColor = COLORS.border}>
                <Icon.Heart filled={isWishlisted} />
              </button>
            </div>

            <button className="btn-ghost" style={{ width: "100%", justifyContent: "center", marginBottom: 28 }} onClick={handleBuyNow}>
              Buy Now — Checkout Directly
            </button>

            {/* Trust badges */}
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {[[Icon.Shield, "Secure Payment"], [Icon.Truck, "Free Shipping ₹999+"], [Icon.Refresh, "7-Day Returns"]].map(([I, label]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 6, color: COLORS.textMuted, fontSize: 12 }}>
                  <I />{label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop: 64 }}>
          <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${COLORS.border}`, marginBottom: 32 }}>
            {["description", "details", "reviews"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                padding: "14px 24px", fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 13,
                letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s",
                color: tab === t ? COLORS.accent : COLORS.textMuted,
                borderBottom: `2px solid ${tab === t ? COLORS.accent : "transparent"}`,
                marginBottom: -1,
              }}>
                {t}
              </button>
            ))}
          </div>

          {tab === "description" && (
            <div style={{ maxWidth: 680 }}>
              <p style={{ color: COLORS.textMuted, fontSize: 16, lineHeight: 1.8 }}>{product.description}</p>
            </div>
          )}
          {tab === "details" && (
            <ul style={{ maxWidth: 480, listStyle: "none" }}>
              {product.details.map((d, i) => (
                <li key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: `1px solid ${COLORS.border}`, color: COLORS.textMuted, fontSize: 14 }}>
                  <span style={{ color: COLORS.accent }}><Icon.Check /></span>{d}
                </li>
              ))}
            </ul>
          )}
          {tab === "reviews" && (
            <div style={{ maxWidth: 640 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 24, padding: "24px", background: COLORS.surface, borderRadius: 10, marginBottom: 24 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 48, color: COLORS.accent }}>{product.rating}</div>
                  <div style={{ display: "flex", gap: 2, justifyContent: "center" }}>{[1,2,3,4,5].map(s => <Icon.Star key={s} filled />)}</div>
                  <div style={{ color: COLORS.textMuted, fontSize: 12, marginTop: 4 }}>{product.reviews} reviews</div>
                </div>
                <div style={{ flex: 1 }}>
                  {[5,4,3,2,1].map(s => (
                    <div key={s} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: COLORS.textMuted, width: 8 }}>{s}</span>
                      <div style={{ flex: 1, height: 4, background: COLORS.surfaceAlt, borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", background: COLORS.accent, width: `${s === 5 ? 75 : s === 4 ? 15 : 5}%`, transition: "width 0.8s" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {TESTIMONIALS.slice(0, 3).map(t => (
                <div key={t.id} style={{ padding: "20px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 36, height: 36, background: COLORS.accent, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontWeight: 700, color: COLORS.bg, fontSize: 12 }}>{t.avatar}</div>
                    <div>
                      <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                      <div style={{ display: "flex", gap: 2 }}>{[1,2,3,4,5].map(s => <Icon.Star key={s} filled />)}</div>
                    </div>
                  </div>
                  <p style={{ color: COLORS.textMuted, fontSize: 14, lineHeight: 1.7 }}>{t.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: 80 }}>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", marginBottom: 32 }}>You May Also Like</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
              {related.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 0.1} />)}
            </div>
          </div>
        )}
      </div>
      <Footer />

      <style>{`@media (max-width: 768px) { .product-detail-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: CART
// ═══════════════════════════════════════════════════════════════════════════════

function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQty, navigate, clearCart } = useApp();
  const shipping = cartTotal > 999 ? 0 : 99;
  const total = cartTotal + shipping;

  return (
    <div style={{ paddingTop: 88, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>
        <div style={{ marginBottom: 40 }}>
          <div className="section-label" style={{ marginBottom: 8 }}>Review</div>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)" }}>Your Cart</h1>
        </div>

        {cart.length === 0 ? (
          <div style={{ textAlign: "center", padding: "96px 0" }}>
            <div style={{ fontSize: 64, marginBottom: 24 }}>🛍️</div>
            <h2 style={{ marginBottom: 12 }}>Your cart is empty</h2>
            <p style={{ color: COLORS.textMuted, marginBottom: 32 }}>Discover pieces that speak to you</p>
            <button className="btn-primary" onClick={() => navigate("shop")}>Start Shopping <Icon.Arrow /></button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 40, alignItems: "start" }}>
            {/* Items */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <p style={{ color: COLORS.textMuted, fontSize: 14 }}>{cart.length} item{cart.length !== 1 ? "s" : ""}</p>
                <button onClick={clearCart} style={{ color: COLORS.textFaint, fontSize: 12, transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = COLORS.danger}
                  onMouseLeave={e => e.target.style.color = COLORS.textFaint}>Clear All</button>
              </div>

              {cart.map(item => (
                <div key={item.key} style={{ display: "flex", gap: 20, padding: "24px 0", borderBottom: `1px solid ${COLORS.border}`, animation: "fadeIn 0.3s ease" }}>
                  <img src={item.image} alt={item.name} style={{ width: 100, height: 120, objectFit: "cover", borderRadius: 8, flexShrink: 0, cursor: "pointer" }} onClick={() => navigate("product", { id: item.productId })} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 6 }}>
                      <h3 style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 16, lineHeight: 1.3, cursor: "pointer" }} onClick={() => navigate("product", { id: item.productId })}>{item.name}</h3>
                      <button onClick={() => removeFromCart(item.key)} style={{ color: COLORS.textFaint, flexShrink: 0, transition: "color 0.2s" }}
                        onMouseEnter={e => e.currentTarget.style.color = COLORS.danger}
                        onMouseLeave={e => e.currentTarget.style.color = COLORS.textFaint}>
                        <Icon.X size={16} />
                      </button>
                    </div>
                    <p style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 16 }}>{item.colorName} · Size {item.size}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", border: `1px solid ${COLORS.border}`, borderRadius: 6, overflow: "hidden" }}>
                        <button onClick={() => updateQty(item.key, -1)} style={{ width: 36, height: 40, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.textMuted, cursor: "pointer", transition: "all 0.2s" }}
                          onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceAlt}
                          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                          <Icon.Minus />
                        </button>
                        <span style={{ width: 40, textAlign: "center", fontFamily: "Syne, sans-serif", fontWeight: 700 }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.key, 1)} style={{ width: 36, height: 40, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.textMuted, cursor: "pointer", transition: "all 0.2s" }}
                          onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceAlt}
                          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                          <Icon.Plus />
                        </button>
                      </div>
                      <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 18, color: COLORS.accent }}>₹{(item.price * item.qty).toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 28, position: "sticky", top: 100 }}>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, marginBottom: 24 }}>Order Summary</h3>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: COLORS.textMuted, marginBottom: 10 }}>
                <span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: COLORS.textMuted, marginBottom: 16 }}>
                <span>Shipping</span><span style={{ color: shipping === 0 ? COLORS.success : COLORS.text }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
              </div>
              {shipping > 0 && (
                <div style={{ background: "rgba(200,169,110,0.08)", border: `1px solid rgba(200,169,110,0.2)`, borderRadius: 6, padding: "10px 14px", marginBottom: 16 }}>
                  <p style={{ fontSize: 12, color: COLORS.accent }}>Add ₹{(999 - cartTotal).toLocaleString()} more for FREE shipping!</p>
                </div>
              )}
              <div className="divider" style={{ marginBottom: 16 }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 24 }}>
                <span>Total</span><span style={{ color: COLORS.accent }}>₹{total.toLocaleString()}</span>
              </div>
              <button className="btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 12 }} onClick={() => navigate("checkout")}>
                Checkout <Icon.Arrow />
              </button>
              <button className="btn-ghost" style={{ width: "100%", justifyContent: "center" }} onClick={() => navigate("shop")}>
                Continue Shopping
              </button>

              <div style={{ marginTop: 20, padding: "16px 0", borderTop: `1px solid ${COLORS.border}` }}>
                {[[Icon.Shield, "256-bit SSL Secure Payment"], [Icon.Truck, "Express delivery available"]].map(([I, label]) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.textMuted, fontSize: 12, marginBottom: 8 }}>
                    <span style={{ color: COLORS.accent }}><I /></span>{label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: CHECKOUT
// ═══════════════════════════════════════════════════════════════════════════════

function CheckoutPage() {
  const { cart, cartTotal, clearCart, navigate, saveOrder, showNotification } = useApp();
  const shipping = cartTotal > 999 ? 0 : 99;
  const total = cartTotal + shipping;

  const [step, setStep] = useState(1); // 1: address, 2: payment
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("razorpay");

  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", pincode: "", landmark: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = "Required";
    if (!form.lastName.trim()) errs.lastName = "Required";
    if (!form.email.includes("@")) errs.email = "Valid email required";
    if (form.phone.length < 10) errs.phone = "Valid phone required";
    if (!form.address.trim()) errs.address = "Required";
    if (!form.city.trim()) errs.city = "Required";
    if (!form.state) errs.state = "Required";
    if (form.pincode.length !== 6) errs.pincode = "Valid 6-digit pincode required";
    return errs;
  };

  const handleNext = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const loadRazorpay = () => new Promise((resolve) => {
    if (window.Razorpay) { resolve(true); return; }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  const handlePayment = async () => {
    if (cart.length === 0) { showNotification("Your cart is empty", "error"); return; }
    setLoading(true);

    if (paymentMethod === "razorpay") {
      const loaded = await loadRazorpay();
      if (!loaded) {
        showNotification("Payment gateway failed to load. Check your connection.", "error");
        setLoading(false);
        return;
      }

      // In production: call your backend to create a Razorpay order and get order_id
      // Backend endpoint: POST /api/create-order → { id, amount, currency }
      // For now, we simulate the order creation

      const orderData = {
        items: cart,
        customer: form,
        amount: total,
        shipping: { name: `${form.firstName} ${form.lastName}`, phone: form.phone, address: form.address, city: form.city, state: form.state, pincode: form.pincode },
      };

      const options = {
        key: RAZORPAY_KEY_ID, // Replace with your actual Razorpay Key ID
        amount: total * 100, // Amount in paise
        currency: "INR",
        name: BRAND.name,
        description: `Order for ${cart.length} item${cart.length > 1 ? "s" : ""}`,
        image: "", // Add your logo URL
        // order_id: "order_XXXXXX", // This should come from your backend
        handler: function (response) {
          // Payment successful
          // In production: verify payment signature on backend
          // POST /api/verify-payment → { razorpay_order_id, razorpay_payment_id, razorpay_signature }
          const order = saveOrder({
            ...orderData,
            paymentId: response.razorpay_payment_id,
            paymentMethod: "Razorpay",
            status: "confirmed",
          });
          clearCart();
          setLoading(false);
          navigate("success");
        },
        prefill: {
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          contact: form.phone,
        },
        notes: {
          address: `${form.address}, ${form.city}, ${form.state} - ${form.pincode}`,
        },
        theme: { color: COLORS.accent },
        modal: {
          ondismiss: () => { setLoading(false); },
        },
      };

      try {
        const rzp = new window.Razorpay(options);
        rzp.on("payment.failed", function (response) {
          showNotification(`Payment failed: ${response.error.description}`, "error");
          setLoading(false);
        });
        rzp.open();
      } catch (err) {
        showNotification("Failed to open payment. Try again.", "error");
        setLoading(false);
      }

    } else if (paymentMethod === "cod") {
      // Cash on Delivery
      setTimeout(() => {
        const order = saveOrder({
          items: cart,
          customer: form,
          amount: total,
          paymentMethod: "Cash on Delivery",
          shipping: { name: `${form.firstName} ${form.lastName}`, phone: form.phone, address: form.address, city: form.city, state: form.state, pincode: form.pincode },
        });
        clearCart();
        setLoading(false);
        navigate("success");
      }, 1200);
    }
  };

  if (cart.length === 0 && step === 1) return (
    <div style={{ paddingTop: 120, textAlign: "center", padding: "120px 32px" }}>
      <h2 style={{ marginBottom: 16 }}>No items to checkout</h2>
      <button className="btn-primary" onClick={() => navigate("shop")}>Go Shopping</button>
    </div>
  );

  const InputField = ({ label, name, type = "text", placeholder, required, half }) => (
    <div style={{ gridColumn: half ? "span 1" : "span 2" }}>
      <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>
        {label}{required && <span style={{ color: COLORS.accent }}> *</span>}
      </label>
      <input name={name} type={type} placeholder={placeholder} value={form[name]} onChange={handleChange}
        style={{ borderColor: errors[name] ? COLORS.danger : undefined }} />
      {errors[name] && <p style={{ color: COLORS.danger, fontSize: 11, marginTop: 4 }}>{errors[name]}</p>}
    </div>
  );

  return (
    <div style={{ paddingTop: 88, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 32px" }}>
        <div style={{ marginBottom: 40 }}>
          <div className="section-label" style={{ marginBottom: 8 }}>Secure Checkout</div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>Complete Your Order</h1>
        </div>

        {/* Steps */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 48 }}>
          {[["1", "Shipping"], ["2", "Payment"]].map(([n, label], i) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14,
                background: step >= parseInt(n) ? COLORS.accent : COLORS.surfaceAlt,
                color: step >= parseInt(n) ? COLORS.bg : COLORS.textMuted,
                transition: "all 0.3s",
              }}>
                {step > parseInt(n) ? <Icon.Check /> : n}
              </div>
              <span style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 600, color: step >= parseInt(n) ? COLORS.text : COLORS.textMuted }}>
                {label}
              </span>
              {i < 1 && <div style={{ width: 40, height: 1, background: step > 1 ? COLORS.accent : COLORS.border, transition: "background 0.3s", margin: "0 8px" }} />}
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 40, alignItems: "start" }}>
          {/* Form */}
          <div>
            {step === 1 && (
              <div key="step1" style={{ animation: "fadeUp 0.4s both" }}>
                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 32, marginBottom: 24 }}>
                  <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 16, marginBottom: 24 }}>Contact Information</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <InputField label="First Name" name="firstName" placeholder="Arjun" required half />
                    <InputField label="Last Name" name="lastName" placeholder="Mehta" required half />
                    <InputField label="Email Address" name="email" type="email" placeholder="arjun@example.com" required />
                    <InputField label="Phone Number" name="phone" type="tel" placeholder="+91 98765 43210" required />
                  </div>
                </div>

                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 32 }}>
                  <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 16, marginBottom: 24 }}>Shipping Address</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div style={{ gridColumn: "span 2" }}>
                      <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>
                        Street Address <span style={{ color: COLORS.accent }}>*</span>
                      </label>
                      <input name="address" placeholder="House no., Building, Street, Area" value={form.address} onChange={handleChange}
                        style={{ borderColor: errors.address ? COLORS.danger : undefined }} />
                      {errors.address && <p style={{ color: COLORS.danger, fontSize: 11, marginTop: 4 }}>{errors.address}</p>}
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>
                        Landmark
                      </label>
                      <input name="landmark" placeholder="Near..." value={form.landmark} onChange={handleChange} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>
                        City <span style={{ color: COLORS.accent }}>*</span>
                      </label>
                      <input name="city" placeholder="Mumbai" value={form.city} onChange={handleChange}
                        style={{ borderColor: errors.city ? COLORS.danger : undefined }} />
                      {errors.city && <p style={{ color: COLORS.danger, fontSize: 11, marginTop: 4 }}>{errors.city}</p>}
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>
                        State <span style={{ color: COLORS.accent }}>*</span>
                      </label>
                      <select name="state" value={form.state} onChange={handleChange}
                        style={{ borderColor: errors.state ? COLORS.danger : undefined }}>
                        <option value="">Select State</option>
                        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.state && <p style={{ color: COLORS.danger, fontSize: 11, marginTop: 4 }}>{errors.state}</p>}
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>
                        Pincode <span style={{ color: COLORS.accent }}>*</span>
                      </label>
                      <input name="pincode" placeholder="400001" maxLength={6} value={form.pincode} onChange={handleChange}
                        style={{ borderColor: errors.pincode ? COLORS.danger : undefined }} />
                      {errors.pincode && <p style={{ color: COLORS.danger, fontSize: 11, marginTop: 4 }}>{errors.pincode}</p>}
                    </div>
                  </div>
                </div>

                <button className="btn-primary" style={{ marginTop: 24, width: "100%", justifyContent: "center", padding: "16px 32px", fontSize: 14 }} onClick={handleNext}>
                  Continue to Payment <Icon.Arrow />
                </button>
              </div>
            )}

            {step === 2 && (
              <div key="step2" style={{ animation: "fadeUp 0.4s both" }}>
                {/* Address summary */}
                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 24, marginBottom: 24 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 14 }}>Delivering to</h3>
                    <button onClick={() => setStep(1)} style={{ fontSize: 12, color: COLORS.accent, cursor: "pointer" }}>Edit</button>
                  </div>
                  <p style={{ color: COLORS.textMuted, fontSize: 14, lineHeight: 1.6 }}>
                    {form.firstName} {form.lastName} · {form.phone}<br />
                    {form.address}{form.landmark ? `, ${form.landmark}` : ""}<br />
                    {form.city}, {form.state} - {form.pincode}
                  </p>
                </div>

                {/* Payment methods */}
                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 32 }}>
                  <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 16, marginBottom: 24 }}>Payment Method</h3>

                  {[
                    {
                      id: "razorpay",
                      label: "Pay Online",
                      sub: "UPI • Debit/Credit Card • Net Banking • Wallets",
                      badge: "Recommended",
                      icon: "⚡",
                    },
                    {
                      id: "cod",
                      label: "Cash on Delivery",
                      sub: "Pay when your order arrives",
                      icon: "💰",
                    },
                  ].map(m => (
                    <div key={m.id} onClick={() => setPaymentMethod(m.id)}
                      style={{
                        border: `2px solid ${paymentMethod === m.id ? COLORS.accent : COLORS.border}`,
                        borderRadius: 10, padding: 20, marginBottom: 12, cursor: "pointer",
                        background: paymentMethod === m.id ? "rgba(200,169,110,0.05)" : "transparent",
                        transition: "all 0.2s",
                      }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <div style={{
                          width: 44, height: 44, borderRadius: "50%",
                          background: paymentMethod === m.id ? COLORS.accent : COLORS.surfaceAlt,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 20, transition: "all 0.2s",
                        }}>{m.icon}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>{m.label}</span>
                            {m.badge && <span className="tag tag-new">{m.badge}</span>}
                          </div>
                          <p style={{ color: COLORS.textMuted, fontSize: 13, marginTop: 2 }}>{m.sub}</p>
                        </div>
                        <div style={{
                          width: 20, height: 20, borderRadius: "50%",
                          border: `2px solid ${paymentMethod === m.id ? COLORS.accent : COLORS.border}`,
                          background: paymentMethod === m.id ? COLORS.accent : "transparent",
                          transition: "all 0.2s",
                        }} />
                      </div>
                    </div>
                  ))}

                  {paymentMethod === "razorpay" && (
                    <div style={{ background: "rgba(200,169,110,0.06)", border: `1px solid rgba(200,169,110,0.15)`, borderRadius: 8, padding: "12px 16px", marginTop: 8 }}>
                      <p style={{ fontSize: 12, color: COLORS.textMuted }}>
                        🔒 Secured by <strong style={{ color: COLORS.accent }}>Razorpay</strong>. Supports UPI (GPay, PhonePe, Paytm), Visa, Mastercard, Amex, Net Banking & all major wallets.
                      </p>
                    </div>
                  )}

                  <button className="btn-primary" style={{ marginTop: 24, width: "100%", justifyContent: "center", padding: "16px 32px", fontSize: 14 }}
                    onClick={handlePayment} disabled={loading}>
                    {loading ? (
                      <><Icon.Spinner /> Processing...</>
                    ) : (
                      <>{paymentMethod === "cod" ? "Place Order (COD)" : `Pay ₹${total.toLocaleString()}`} <Icon.Arrow /></>
                    )}
                  </button>

                  <p style={{ textAlign: "center", fontSize: 11, color: COLORS.textFaint, marginTop: 12 }}>
                    <Icon.Shield /> SSL encrypted · Your data is protected
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 28, position: "sticky", top: 100 }}>
            <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 16, marginBottom: 20 }}>Order Summary</h3>

            <div style={{ maxHeight: 280, overflowY: "auto", marginBottom: 20 }}>
              {cart.map(item => (
                <div key={item.key} style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center" }}>
                  <div style={{ position: "relative", flexShrink: 0 }}>
                    <img src={item.image} alt={item.name} style={{ width: 56, height: 68, objectFit: "cover", borderRadius: 6 }} />
                    <div style={{ position: "absolute", top: -6, right: -6, width: 20, height: 20, background: COLORS.accent, borderRadius: "50%", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 10, color: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {item.qty}
                    </div>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 13, lineHeight: 1.3, marginBottom: 2 }}>{item.name}</p>
                    <p style={{ color: COLORS.textMuted, fontSize: 11 }}>Size {item.size} · {item.colorName}</p>
                  </div>
                  <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: COLORS.accent, flexShrink: 0 }}>₹{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="divider" style={{ marginBottom: 16 }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: COLORS.textMuted, marginBottom: 8 }}>
              <span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: COLORS.textMuted, marginBottom: 16 }}>
              <span>Shipping</span><span style={{ color: shipping === 0 ? COLORS.success : COLORS.text }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
            </div>
            <div className="divider" style={{ marginBottom: 16 }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20 }}>
              <span>Total</span><span style={{ color: COLORS.accent }}>₹{total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: ORDER SUCCESS
// ═══════════════════════════════════════════════════════════════════════════════

function SuccessPage() {
  const { navigate, lastOrder, orders } = useApp();
  const order = lastOrder || orders[0];

  useEffect(() => {
    // Confetti-like animation
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: -20,
      size: Math.random() * 6 + 3,
      speed: Math.random() * 3 + 1.5,
      color: [COLORS.accent, "#fff", COLORS.accentLight, "#e0c898"][Math.floor(Math.random() * 4)],
      wobble: Math.random() * 3,
      wobbleOffset: Math.random() * Math.PI * 2,
    }));

    let frame;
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
        if (p.y > canvas.height) { p.y = -20; p.x = Math.random() * canvas.width; }
      });
      frame = requestAnimationFrame(animate);
    };
    animate();
    const timer = setTimeout(() => cancelAnimationFrame(frame), 5000);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); };
  }, []);

  return (
    <div style={{ paddingTop: 88, minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "88px 32px 64px", textAlign: "center" }}>
      <canvas id="confetti-canvas" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 5 }} />

      <div style={{ maxWidth: 560, width: "100%", animation: "fadeUp 0.8s cubic-bezier(0.4,0,0.2,1)" }}>
        <div style={{
          width: 96, height: 96, background: "rgba(82,192,122,0.15)", border: `2px solid ${COLORS.success}`,
          borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 32px", color: COLORS.success, fontSize: 40,
        }}>
          ✓
        </div>

        <div className="section-label" style={{ justifyContent: "center", marginBottom: 16 }}>Order Confirmed</div>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", marginBottom: 16, lineHeight: 1.2 }}>
          Thank You for<br />
          <span style={{ color: COLORS.accent, fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", fontWeight: 400 }}>Your Order!</span>
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
          We've received your order and will start preparing it right away. You'll receive a confirmation email shortly.
        </p>

        {order && (
          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 28, textAlign: "left", marginBottom: 32 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>Order ID</p>
                <p style={{ color: COLORS.accent, fontFamily: "Syne, sans-serif", fontSize: 13, letterSpacing: "0.1em" }}>{order.id}</p>
              </div>
              <span className="tag tag-new">Confirmed</span>
            </div>

            <div className="divider" style={{ marginBottom: 16 }} />

            {order.items?.map(item => (
              <div key={item.key} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                <img src={item.image} alt={item.name} style={{ width: 48, height: 56, objectFit: "cover", borderRadius: 6 }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 13 }}>{item.name}</p>
                  <p style={{ color: COLORS.textMuted, fontSize: 11 }}>Size {item.size} · Qty {item.qty}</p>
                </div>
                <span style={{ color: COLORS.accent, fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 13 }}>₹{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}

            <div className="divider" style={{ margin: "16px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: COLORS.textMuted, fontSize: 14 }}>Total Paid</span>
              <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 20, color: COLORS.accent }}>₹{order.amount?.toLocaleString()}</span>
            </div>

            {order.customer && (
              <>
                <div className="divider" style={{ margin: "16px 0" }} />
                <p style={{ fontSize: 12, color: COLORS.textMuted }}>
                  Delivering to: <span style={{ color: COLORS.text }}>{order.customer.firstName} {order.customer.lastName}, {order.customer.city}</span>
                </p>
                <p style={{ fontSize: 12, color: COLORS.textMuted }}>
                  Method: <span style={{ color: COLORS.text }}>{order.paymentMethod}</span>
                </p>
              </>
            )}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => navigate("shop")}>Continue Shopping <Icon.Arrow /></button>
          <button className="btn-ghost" onClick={() => navigate("home")}>Back to Home</button>
        </div>

        <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
          {[[Icon.Truck, "Dispatched in 1-2 days"], [Icon.Shield, "Order tracked & secured"]].map(([I, label]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, color: COLORS.textMuted, fontSize: 12 }}>
              <span style={{ color: COLORS.accent }}><I /></span>{label}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: ABOUT
// ═══════════════════════════════════════════════════════════════════════════════

function AboutPage() {
  const { navigate } = useApp();

  return (
    <div style={{ paddingTop: 88, minHeight: "100vh" }}>
      {/* Hero */}
      <div style={{ position: "relative", height: 500, overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=90" alt="About" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.8))" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 48px" }}>
          <div className="section-label" style={{ marginBottom: 16 }}>Our Story</div>
          <h1 style={{ fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 1.1, maxWidth: 700 }}>
            Crafted in India.<br />
            <span style={{ color: COLORS.accent, fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", fontWeight: 300 }}>Worn Worldwide.</span>
          </h1>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 32px" }}>
        {/* Mission */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, marginBottom: 96, alignItems: "center" }}>
          <div style={{ animation: "fadeUp 0.6s both" }}>
            <div className="section-label" style={{ marginBottom: 16 }}>The Beginning</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 24 }}>Born from a Frustration</h2>
            <p style={{ color: COLORS.textMuted, fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}>
              In 2019, our founders Karan and Nisha were tired of the same choice: pay ₹15,000 for a foreign brand or settle for fast fashion that falls apart after three washes.
            </p>
            <p style={{ color: COLORS.textMuted, fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}>
              They started NOIR with one question: what if premium materials, thoughtful design, and honest pricing could coexist? What if luxury wasn't about the logo?
            </p>
            <p style={{ color: COLORS.textMuted, fontSize: 16, lineHeight: 1.8 }}>
              Today, NOIR is worn by architects in Bandra, musicians in Bangalore, and creatives across the world. We've never compromised on material. We never will.
            </p>
          </div>
          <div style={{ position: "relative" }}>
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=90" alt="Founders" style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", borderRadius: 10 }} />
          </div>
        </div>

        {/* Values */}
        <div style={{ marginBottom: 96 }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-label" style={{ justifyContent: "center", marginBottom: 12 }}>What Drives Us</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>Our Values</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
            {[
              { title: "Quality First", desc: "Every fabric goes through 12-point quality checks. We reject 30% of sourced materials. That's the NOIR standard.", icon: "✦" },
              { title: "Honest Pricing", desc: "We charge what it costs to make something great, plus a fair margin. No artificial markups. No fake discounts.", icon: "◈" },
              { title: "Made in India", desc: "Every piece is crafted by skilled artisans in our Mumbai and Tirupur facilities. We pay living wages, always.", icon: "◉" },
              { title: "Timeless Design", desc: "We don't chase trends. Our pieces are designed to be worn for years, not just for this season.", icon: "◇" },
            ].map((v, i) => (
              <div key={v.title} style={{
                background: COLORS.surface, border: `1px solid ${COLORS.border}`,
                borderRadius: 10, padding: 28,
                animation: `fadeUp 0.6s ${i * 0.1}s both`,
              }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontSize: 28, color: COLORS.accent, marginBottom: 16 }}>{v.icon}</div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, marginBottom: 12 }}>{v.title}</h3>
                <p style={{ color: COLORS.textMuted, fontSize: 14, lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Numbers */}
        <div style={{ background: COLORS.accent, borderRadius: 16, padding: "56px 40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 32, textAlign: "center" }}>
            {[["10K+", "Happy Customers"], ["6", "Years of Craft"], ["200+", "Products Designed"], ["4.8★", "Average Rating"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 52, fontWeight: 400, color: COLORS.bg, lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: 13, color: "rgba(10,10,10,0.6)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 8, fontFamily: "Syne, sans-serif" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 64 }}>
          <button className="btn-primary" onClick={() => navigate("shop")}>Shop the Collection <Icon.Arrow /></button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGE: CONTACT
// ═══════════════════════════════════════════════════════════════════════════════

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  return (
    <div style={{ paddingTop: 88, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 32px" }}>
        <div style={{ marginBottom: 56, textAlign: "center" }}>
          <div className="section-label" style={{ justifyContent: "center", marginBottom: 12 }}>Get In Touch</div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", marginBottom: 16 }}>We'd Love to Hear From You</h1>
          <p style={{ color: COLORS.textMuted, fontSize: 16, maxWidth: 480, margin: "0 auto" }}>
            Questions, collaborations, feedback, or just want to say hi—we're here.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 64, alignItems: "start" }}>
          {/* Info */}
          <div>
            {[
              { icon: Icon.Mail, label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}` },
              { icon: Icon.Pin, label: "Address", value: BRAND.address },
              { icon: Icon.Twitter, label: "Phone", value: BRAND.phone, href: `tel:${BRAND.phone}` },
            ].map(({ icon: I, label, value, href }) => (
              <div key={label} style={{ display: "flex", gap: 16, padding: "20px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                <div style={{ width: 44, height: 44, background: "rgba(200,169,110,0.1)", border: `1px solid rgba(200,169,110,0.2)`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.accent, flexShrink: 0 }}>
                  <I />
                </div>
                <div>
                  <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.1em", color: COLORS.textMuted, marginBottom: 4 }}>{label}</p>
                  {href ? (
                    <a href={href} style={{ color: COLORS.text, fontSize: 15, textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = COLORS.accent} onMouseLeave={e => e.target.style.color = COLORS.text}>{value}</a>
                  ) : (
                    <p style={{ color: COLORS.text, fontSize: 15 }}>{value}</p>
                  )}
                </div>
              </div>
            ))}

            <div style={{ marginTop: 32, padding: 24, background: COLORS.surface, borderRadius: 10, border: `1px solid ${COLORS.border}` }}>
              <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em", color: COLORS.textMuted, marginBottom: 8 }}>Response Time</p>
              <p style={{ color: COLORS.text, fontSize: 15 }}>We respond within <span style={{ color: COLORS.accent, fontWeight: 600 }}>24 hours</span> on business days (Mon–Sat).</p>
            </div>
          </div>

          {/* Form */}
          {submitted ? (
            <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 48, textAlign: "center", animation: "fadeUp 0.5s both" }}>
              <div style={{ fontSize: 48, marginBottom: 24 }}>✉️</div>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 24, marginBottom: 12 }}>Message Received!</h3>
              <p style={{ color: COLORS.textMuted, fontSize: 15 }}>We'll get back to you within 24 hours. Check your inbox for a confirmation.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 32, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>Name *</label>
                  <input placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>Email *</label>
                  <input type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>Subject</label>
                <input placeholder="Order issue, Collaboration, Feedback..." value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 12, fontFamily: "Syne, sans-serif", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.textMuted, marginBottom: 6 }}>Message *</label>
                <textarea placeholder="Tell us everything..." rows={6} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required style={{ resize: "vertical" }} />
              </div>
              <button type="submit" className="btn-primary" style={{ justifyContent: "center", padding: "15px 32px" }} disabled={loading}>
                {loading ? <><Icon.Spinner /> Sending...</> : <>Send Message <Icon.Arrow /></>}
              </button>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════

function Router() {
  const { page } = useApp();

  const pages = {
    home: <HomePage />,
    shop: <ShopPage />,
    product: <ProductPage />,
    cart: <CartPage />,
    checkout: <CheckoutPage />,
    success: <SuccessPage />,
    about: <AboutPage />,
    contact: <ContactPage />,
  };

  return (
    <div style={{ animation: "fadeIn 0.3s ease" }} key={page}>
      {pages[page] || <HomePage />}
    </div>
  );
}

export default function App() {
  return (
    <>
      <style>{globalStyles}</style>
      <AppProvider>
        <Navbar />
        <CartDrawer />
        <NotificationToast />
        <Router />
      </AppProvider>
    </>
  );
}
