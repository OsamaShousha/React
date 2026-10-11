
import React from 'react'
import "./tech.css"
import ProductCard from './ProductCard'
import product from "./data.js"
const Tech = () => {

// const product =[
//     {
//         id:1,
//         name:"Apple iMac 27, 1TB, Reting 5K",
//         price:169999,
//        originalPrice:1999,
//        discount:"35% OFF",
//        rating:5.0,
//        image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
//        isBestSeller:false
//     },

//     {
//             id:2,
//         name:"Apple iMac 27, 1TB, Reting 5K",
//         price:1699,
//        originalPrice:1999,
//        discount:"35% OFF",
//        rating:5.0,
//        image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=400&q=80",
//        isBestSeller:false
//     },

//     {
//          id:3,
//         name:"Apple iMac 27, 1TB, Reting 5K",
//         price:169999,
//        originalPrice:1999,
//        discount:"35% OFF",
//        rating:5.0,
//       image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=400&q=80",
//        isBestSeller:false
//     },

//     {
//          id:4,
//         name:"Apple iMac 27, 1TB, Reting 5K",
//         price:169999,
//        originalPrice:1999,
//        discount:"35% OFF",
//        rating:5.0,
//        image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=400&q=80",
//        isBestSeller:false
//     } 
// ];


// function Box({children}){
//     return <div>{children}</div>
// }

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

    <ProductCard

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
  export default Tech


    {/* <section className="products-section" id="products">
      <div className="section-heading">
        <h2>Best Seller</h2>
        <a href="#products">View All Products →</a>
      </div>Name

      <div className="product-grid" id="productGrid"> */}
        {/* <ProductCard 
        name="Apple iMac 27, 1TB, Reting 5K"
        price={169999}
       originalPrice={1999}
       discount="35% OFF"
       rating={5.0}
       image="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=400&q=80"
       isBestSeller={false}
        
        />

        <article className="product-card" data-name="MacBook Air M2">
          <div className="product-image">
            <button className="favorite" aria-label="Add MacBook to favorites">♡</button>
            <img
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80"
              alt="MacBook Air M2"
            />
          </div>
          <h3>MacBook Air M2</h3>
          <div className="rating">★★★★☆ <small>(128)</small></div>
          <p className="price-row">$1,099</p>
          <button className="button add-cart">🛒 Add to Cart</button>
        </article>

        <article className="product-card" data-name="iPhone 15 Pro">
          <div className="product-image">
            <button className="favorite" aria-label="Add iPhone to favorites">♡</button>
            <img
              src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=400&q=80"
              alt="iPhone 15 Pro"
            />
          </div>
          <h3>iPhone 15 Pro</h3>
          <div className="rating">★★★★★ <small>(256)</small></div>
          <p className="price">$999</p>
          <button className="button add-cart">🛒 Add to Cart</button>
        </article>

        <article className="product-card" data-name="AirPods Pro">
          <div className="product-image">
            <button className="favorite" aria-label="Add AirPods to favorites">♡</button>
            <img
              src="https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?auto=format&fit=crop&w=400&q=80"
              alt="Wireless earbuds"
            />
          </div>
          <h3>AirPods Pro (2nd Gen)</h3>
          <div className="rating">★★★★☆ <small>(189)</small></div>
          <p className="price">$249</p>
          <button className="button add-cart">🛒 Add to Cart</button>
        </article>

        <article className="product-card" data-name="Sony WH-1000XM5">
          <div className="product-image">
            <button className="favorite" aria-label="Add headphones to favorites">♡</button>
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80"
              alt="Headphones"
            />
          </div>
          <h3>Sony WH-1000XM5</h3>
          <div className="rating">★★★★★ <small>(142)</small></div>
          <p className="price">$349</p>
          <button className="add-btn">🛒 Add to Cart</button>
        </article>

        <article className="product-card" data-name="PlayStation 5">
          <div className="product-image">
            <button className="favorite" aria-label="Add PlayStation to favorites">♡</button>
            <img
              src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=400&q=80"
              alt="Gaming console"
            />
          </div>
          <h3>PlayStation 5</h3>
          <div className="rating">★★★★☆ <small>(310)</small></div>
          <p className="price">$499</p>
          <button className="add-btn">🛒 Add to Cart</button>
        </article>

      </div>
    </section>
  </main> */}
{/* 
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

//    </>
// );
// }
  {/* <script>
    // Shopping cart counter
    let cartCount = 0;
    const cartCountElement = document.getElementById("cartCount");

    document.querySelectorAll(".add-cart").forEach((button) => {
      button.addEventListener("click", () => {
        cartCount++;
        cartCountElement.textContent = cartCount;
        button.textContent = "✓ Added!";
      });
    });

    // Favorite buttons
    document.querySelectorAll(".favorite").forEach((button) => {
      button.addEventListener("click", () => {
        button.classList.toggle("active");
        button.textContent =
          button.classList.contains("active") ? "♥" : "♡";
      });
    });

    // Search products by name
    const searchInput = document.getElementById("searchInput");
    const productCards = document.querySelectorAll(".product-card");

    searchInput.addEventListener("input", () => {
      const searchTerm = searchInput.value.toLowerCase();

      productCards.forEach((card) => {
        const productName = card.dataset.name.toLowerCase();
        card.style.display = productName.includes(searchTerm)
          ? "flex"
          : "none";
      });
    });
  </script> */}
   {/* </>
  )
} */}

// export default Tech
