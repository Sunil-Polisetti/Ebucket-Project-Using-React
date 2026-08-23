import ProductCard from "./components/ProductCard";
import products from "./data/data";
import "./App.css";
import { useState } from "react";

// ── SVG Icon Components ──────────────────────────────────────
function IconSun() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function IconCart() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

function IconHeart({ filled }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function IconX() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function IconPlus() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconMinus() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconTrash() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function IconBag() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

// ── Main App ─────────────────────────────────────────────────
function App() {
  // State
  const [cartItems, setCartItems] = useState([]);
  const [isDark, setIsDark] = useState(false);
  const [wishList, setWishList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectBrand, setSelectBrand] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);

  // ── Cart functions ───────────────────────────────────────
  function addToCart(product) {
    const existItems = cartItems.find((item) => item.id === product.id);

    if (existItems) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  }

  function removeFromCart(productId) {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  }

  function updateQuantity(productId, change) {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  // calculate total cart items.
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // calculate cart total.
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  // ── Wishlist functions ───────────────────────────────────
  function toggleWishlist(productId) {
    if (wishList.includes(productId)) {
      // Already Exists Remove It.
      setWishList(wishList.filter((id) => id !== productId));
    } else {
      setWishList([...wishList, productId]);
    }
  }

  // Get wishlisted products (full objects)
  const wishListProducts = products.filter((p) => wishList.includes(p.id));

  // Get unique brands for the dropdown
  const brands = ["all", ...new Set(products.map((p) => p.brand))];

  // Step 1: Filter by search term (name or brand)
  let filteredProducts = products.filter((product) => {
    const term = searchTerm.toLowerCase();
    return product.name.toLowerCase().includes(term) || product.brand.toLowerCase().includes(term);
  });

  // Step 2: Filter by selected brand
  if (selectBrand !== "all") {
    filteredProducts = filteredProducts.filter((product) => product.brand === selectBrand);
  }

  // Step 3: Sort based on sortBy
  if (sortBy === "lowToHigh") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "highToLow") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  return (
    <div className={`app ${isDark ? "dark-mode" : ""}`}>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            <span className="logo-icon">◆</span>
            Ebucket
          </a>

          <ul className="nav-links">
            <li>
              <a href="#products" className="nav-link">
                Products
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Deals
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="nav-link">
                About
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            {/* Theme Toggle */}
            <button
              className="nav-btn icon-btn theme-toggle"
              title="Toggle theme"
              onClick={() => setIsDark(!isDark)}
            >
              {isDark ? <IconSun /> : <IconMoon />}
            </button>

            {/* Wishlist Icon */}
            <button
              className="nav-btn icon-btn"
              title="Wishlist"
              onClick={() => { setShowWishlist(true); setShowCart(false); }}
            >
              <IconHeart filled={wishList.length > 0} />
              {wishList.length > 0 && (
                <span className="badge wishlist-badge">{wishList.length}</span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              className="nav-btn icon-btn"
              title="Cart"
              onClick={() => { setShowCart(true); setShowWishlist(false); }}
            >
              <IconCart />
              {cartCount > 0 && <span className="badge cart-badge">{cartCount}</span>}
            </button>

            <button className="nav-btn">Sign In</button>
            <button className="nav-btn primary">
              <IconBag /> Shop Now
            </button>
          </div>
        </div>
      </nav>

      {/* ── Sidebar Overlay ─────────────────────────────── */}
      {(showCart || showWishlist) && (
        <div
          className="sidebar-overlay"
          onClick={() => { setShowCart(false); setShowWishlist(false); }}
        />
      )}

      {/* ── Cart Sidebar ────────────────────────────────── */}
      <div className={`sidebar ${showCart ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">
            <IconCart /> Shopping Cart
          </h2>
          <button className="sidebar-close" onClick={() => setShowCart(false)}>
            <IconX />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="sidebar-empty">
            <div className="sidebar-empty-icon"><IconCart /></div>
            <h3>Your cart is empty</h3>
            <p>Add some products to get started!</p>
          </div>
        ) : (
          <>
            <div className="sidebar-items">
              {cartItems.map((item) => (
                <div className="sidebar-item" key={item.id}>
                  <div className="sidebar-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="sidebar-item-info">
                    <h4 className="sidebar-item-name">{item.name}</h4>
                    <p className="sidebar-item-brand">{item.brand}</p>
                    <span className="sidebar-item-price">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="sidebar-item-actions">
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}>
                        <IconMinus />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}>
                        <IconPlus />
                      </button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      <IconTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="sidebar-footer">
              <div className="sidebar-total">
                <span>Total</span>
                <span className="sidebar-total-price">₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>
              <button className="sidebar-checkout-btn">Proceed to Checkout</button>
              <p className="sidebar-item-count">{cartCount} item{cartCount !== 1 ? "s" : ""} in your cart</p>
            </div>
          </>
        )}
      </div>

      {/* ── Wishlist Sidebar ────────────────────────────── */}
      <div className={`sidebar ${showWishlist ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">
            <IconHeart filled={true} /> Wishlist
          </h2>
          <button className="sidebar-close" onClick={() => setShowWishlist(false)}>
            <IconX />
          </button>
        </div>

        {wishListProducts.length === 0 ? (
          <div className="sidebar-empty">
            <div className="sidebar-empty-icon"><IconHeart filled={false} /></div>
            <h3>Your wishlist is empty</h3>
            <p>Heart some products to save them here!</p>
          </div>
        ) : (
          <>
            <div className="sidebar-items">
              {wishListProducts.map((item) => (
                <div className="sidebar-item" key={item.id}>
                  <div className="sidebar-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="sidebar-item-info">
                    <h4 className="sidebar-item-name">{item.name}</h4>
                    <p className="sidebar-item-brand">{item.brand}</p>
                    <span className="sidebar-item-price">
                      ₹{item.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="sidebar-item-actions">
                    <button
                      className="sidebar-add-cart-btn"
                      onClick={() => addToCart(item)}
                    >
                      <IconCart /> Add
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => toggleWishlist(item.id)}
                    >
                      <IconTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="sidebar-footer">
              <p className="sidebar-item-count">
                {wishListProducts.length} item{wishListProducts.length !== 1 ? "s" : ""} in your wishlist
              </p>
            </div>
          </>
        )}
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">New Arrivals 2026</p>
          <h1 className="hero-title">
            The Future of Tech
            <br />
            <span className="hero-highlight">Is Here.</span>
          </h1>
          <p className="hero-description">
            Discover the latest in premium technology. From powerful computers to cutting-edge
            smartphones, find everything you need in one place.
          </p>
          <div className="hero-cta">
            <button className="btn-primary">Explore Products</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat">
            <span className="stat-number">200+</span>
            <span className="stat-label">Premium Products</span>
          </div>
          <div className="stat">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Customer Support</span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section" id="products">
        <div className="section-header">
          <h2 className="section-title">Best Sellers</h2>
          <p className="section-subtitle">Our most popular products loved by customers</p>
        </div>

        {/* Filters Bar */}
        <div className="filters-bar">
          {/* Search */}
          <div className="filter-group">
            <span className="filter-icon"><IconSearch /></span>
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Brand Filter */}
          <div className="filter-group">
            <label className="filter-label">Brand</label>
            <select
              className="filter-select"
              value={selectBrand}
              onChange={(e) => setSelectBrand(e.target.value)}
            >
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand === "all" ? "All Brands" : brand}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <label className="filter-label">Sort</label>
            <select
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="lowToHigh">Price: Low → High</option>
              <option value="highToLow">Price: High → Low</option>
            </select>
          </div>

          {/* Results count */}
          <span className="results-count">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Rendering Filtered & Sorted Products */}
        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((data) => (
              <ProductCard
                key={data.id}
                id={data.id}
                name={data.name}
                image={data.image}
                price={data.price}
                originalPrice={data.originalPrice}
                rating={data.rating}
                brand={data.brand}
                discount={data.discount}
                isBestSeller={data.isBestSeller}
                isWishListed={wishList.includes(data.id)}
                onAddToCart={() => addToCart(data)}
                onTopggleWishList={() => toggleWishlist(data.id)}
              />
            ))
          ) : (
            <div className="no-results">
              <span className="no-results-icon"><IconSearch /></span>
              <h3>No products found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Ebucket. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
