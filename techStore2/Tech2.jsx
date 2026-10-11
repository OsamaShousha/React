

import React from 'react'

import ProductCard2 from './ProductCard2'
import product from "../techStore/data.js"
import "../techStore/tech.css"




const Tech2 = () => {
     return (
   <>

  







{/* <Box>
    <h1>Osama</h1>
</Box> */}



    <header>
    <div className="logo">🛒 Tech<span>Store</span></div>

    <input
      className="search"
      type="search"
      id="searchInput"
      placeholder="Search for products..."
      aria-label="Search products"
    />

    <nav>
      <a href="#">Home</a>
      <a href="#products">Products</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>

    <div>👤 &nbsp; 🛒 <span id="cartCount">0</span></div>
  </header>

  <main>
    <section className="hero">
      <div className="hero-content">
        <span className="badge">New Arrival</span>
        <h1>iPhone 15 <span>Pro</span></h1>
        <p>
          The most advanced iPhone yet. Powerful. Elegant.
          Built for what's next.
        </p>
        <a href="#products" className="button">Shop Now →</a>
      </div>

      <img
        src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=500&q=80"
        alt="Smartphone"
      />
    </section>

    <section className="categories" aria-label="Product categories">
      <a className="category" href="#products">
        <span className="icon">📱</span>Smartphones
      </a>
      <a className="category" href="#products">
        <span className="icon">💻</span>Laptops
      </a>
      <a className="category" href="#products">
        <span className="icon">🎧</span>Headphones
      </a>
      <a className="category" href="#products">
        <span className="icon">🖥️</span>Monitors
      </a>
      <a className="category" href="#products">
        <span className="icon">⌚</span>Smartwatches
      </a>
      <a className="category" href="#products">
        <span className="icon">🎮</span>Gaming
      </a>
      <a className="category" href="#products">
        <span className="icon">📷</span>Cameras
      </a>
      <a className="category" href="#products">
        <span className="icon">📲</span>Tablets
      </a>
    </section>


    <section className="products-section" id="products">
      <div className="section-heading">
        <h2>Best Seller</h2>
        <a href="#products">View All Products →</a>
      </div>

      <div className="product-grid" id="productGrid">



   {product.map((data)=>{
    return(

    <ProductCard2

   key={data.id}
    name={data.name}
    price={data.price}
    originalPrice={data.originalPrice}
    discount={data.discount}
    rating={data.rating}
    image={data.image}
    isBestSeller={data.isBestSeller}
  

        />
    );
 
    
     
     })}



 </div>
    </section>
  </main>





  <footer id="about">
    <div className="footer-top">
      <div className="logo">🛒 Tech<span>Store</span></div>

      <nav className="footer-links">
        <a href="#">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <div>Facebook · X · Instagram · YouTube</div>
    </div>

    <div className="footer-bottom" id="contact">
      <p>© 2026 TechStore. All rights reserved.</p>
      <p>Better Tech. A Brighter Future.</p>
    </div>
  </footer> 
    </>
  )}
  export default Tech2
