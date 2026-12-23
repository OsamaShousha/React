import React, { useState, useEffect } from "react";
import ProductCard2 from "./ProductCard2.jsx";
import products from "../techStore/data.js";
import "../techStore/tech.css";

const CATEGORIES = [
  { name: "Smartphones", icon: "📱" },
  { name: "Laptops", icon: "💻" },
  { name: "Headphones", icon: "🎧" },
  { name: "Monitors", icon: "🖥️" },
  { name: "Smartwatches", icon: "⌚" },
  { name: "Gaming", icon: "🎮" },
  { name: "Cameras", icon: "📷" },
  { name: "Tablets", icon: "📲" },
];

const Tech2 = () => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("techStoreCart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishListed, setWishListed] = useState(() => {
    try {
      const saved = localStorage.getItem("savedWishList");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("techStoreCart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("savedWishList", JSON.stringify(wishListed));
  }, [wishListed]);

  const handleAddToCart = (itemToAdd) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === itemToAdd.id);
      if (existing) {
        return prev.map((item) =>
          item.id === itemToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...itemToAdd, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleWishlist = (productId) => {
    setWishListed((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const cartCounter = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const filteredProducts = products
    .filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const handleResetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSortBy("featured");
  };

  return (
    <div className="techstore-page">
      <header>
        <div className="logo">
          🛒 Tech<span>Store</span>
        </div>

        <input
          className="search"
          type="search"
          id="searchInput"
          placeholder="Search for products..."
          aria-label="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <nav>
          <a href="#top">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="header-actions">
          <span className="wishlist-pill" title="Wishlist items">
            ❤️ <span>{wishListed.length}</span>
          </span>
          <button
            type="button"
            className="cart-trigger"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping cart, ${cartCounter} items`}
          >
            🛒 <span id="cartCount">{cartCounter}</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-content">
            <span className="hero-badge">New Arrival</span>
            <h1>
              iPhone 15 <span>Pro</span>
            </h1>
            <p>
              The most advanced iPhone yet. Powerful, lightweight titanium
              design built for what&apos;s next.
            </p>
            <a href="#products" className="button">
              Shop Now →
            </a>
          </div>

          <img
            src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=500&q=80"
            alt="iPhone 15 Pro"
          />
        </section>

        <section className="categories" aria-label="Product categories">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                className={`category ${isActive ? "active" : ""}`}
                onClick={() =>
                  setSelectedCategory(isActive ? "All" : cat.name)
                }
              >
                <span className="icon" aria-hidden="true">
                  {cat.icon}
                </span>
                {cat.name}
              </button>
            );
          })}
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <h2>
                {selectedCategory === "All"
                  ? "Featured Products"
                  : selectedCategory}
              </h2>
              <p className="results-count">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            <div className="controls-bar">
              <select
                className="sort-select"
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>

              {(selectedCategory !== "All" || search !== "") && (
                <button
                  type="button"
                  className="reset-link"
                  onClick={handleResetFilters}
                >
                  View All Products →
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <p>No products matched your search.</p>
              <button
                type="button"
                className="button"
                onClick={handleResetFilters}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="product-grid" id="productGrid">
              {filteredProducts.map((item) => (
                <ProductCard2
                  key={item.id}
                  name={item.name}
                  price={item.price}
                  originalPrice={item.originalPrice}
                  discount={item.discount}
                  rating={item.rating}
                  image={item.image}
                  isBestSeller={item.isBestSeller}
                  onAddToCart={() => handleAddToCart(item)}
                  isWishListed={wishListed.includes(item.id)}
                  onToggleWishList={() => handleToggleWishlist(item.id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {isCartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setIsCartOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
        >
          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-header">
              <h2>Your Cart ({cartCounter})</h2>
              <button
                type="button"
                className="cart-close"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p className="cart-empty">Your cart is empty.</p>
            ) : (
              <>
                <ul className="cart-list">
                  {cartItems.map((item) => (
                    <li key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p>${item.price.toLocaleString()}</p>
                        <div className="cart-qty">
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                          <button
                            type="button"
                            className="cart-remove"
                            onClick={() => handleRemoveFromCart(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Total</span>
                    <strong>${totalPrice.toLocaleString()}</strong>
                  </div>
                  <button
                    type="button"
                    className="button cart-checkout"
                    onClick={() => {
                      alert(
                        `Order placed! Total: $${totalPrice.toLocaleString()}`
                      );
                      setCartItems([]);
                      setIsCartOpen(false);
                    }}
                  >
                    Checkout
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      <footer id="about">
        <div className="footer-top">
          <div className="logo">
            🛒 Tech<span>Store</span>
          </div>

          <nav className="footer-links">
            <a href="#top">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer-social">
            Built with React &amp; Vite
          </div>
        </div>

        <div className="footer-bottom" id="contact">
          <p>© 2026 TechStore. All rights reserved.</p>
          <p>Better Tech. A Brighter Future.</p>
        </div>
      </footer>
    </div>
  );
};

export default Tech2;
