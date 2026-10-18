


import React, { useState } from 'react';
import ProductCard2 from './ProductCard2'
import product from "../techStore/data.js"
import "../techStore/tech.css"




const Tech2 = () => {

const allBrands  = [...new Set(product.map(p => p.brand))];



const [cartItems, setCartItems] = useState([]); //
const [WishListed, setWishListed] = useState([]);
const [search, setSearch] = useState("");
const [count, setCount] = useState(0);
const [selectedBrand, setSelectedBrand] = useState("All");
const [sortBy, setSortBy] = useState([]);




// const handleAddToCart = ()=>{
//  setCartCount(prevCount => prevCount + 1);
// }

// const handleWWishListed = ()=>{
//     setWishListed(prevItems => [...prevItems, item]);
// }



function handleAddToCart(product)
{
  // Check if item exists
  const existingItem = cartItems.find(item=>{
    return item.id === product.id});

    if(existingItem)
    {
      setCartItems(cartItems.map(item => //[array of objects]
        //.map will create array of objects
        item.id === product.id ? 
      {...item, quantity : item.quantity + 1} : item))
    }
    else
      {
      //product not there
      // wec reat array becouse  there is map her
      // we create variable quantity and give value 1
      // as initialize value becouse creating item 
      setCartItems([...cartItems, {...product, quantity : 1}])
     }
}


const handleToggleWishlist = (productId) => {
  setWishListed((prev) =>
    prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
  );
};

//Calculate total nummber of cart Items
//if user click on an object so function add quantity properties
const cartCounter = cartItems.reduce((total, item)=>{
  return total + item.quantity 
}, 0)

const tatalPrice =  cartItems.reduce((total, item) =>{ 
  return total + (item.price)*item.quantity}, 0);

//  Min 60



  // Search using filter based on Brand


      
const filteredProducts = product.filter((item) => {
  const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
  const matchesBrand = selectedBrand === "All" || item.brand === selectedBrand;
  return matchesSearch && matchesBrand;
});



  
     return (
     <div >





    <header>
    <div className="logo">🛒 Tech<span>Store</span></div>

    <input
      className="search"
      type="search"
      id="searchInput"
      placeholder="Search for products..."
      aria-label="Search products"
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
    />
   

    <nav>
      <a href="#">Home</a>
      <a href="#products">Products</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>

    <div>👤 &nbsp; 🛒 <span id="cartCount">{cartCounter}</span></div>
  </header>


 <h2>You Search about: {search}</h2>
  <h2>You click {cartCounter} on times {cartItems.length} </h2>
  <h2>BRANDS :{product.map(p=>(p.brand)).join("-git  ")}</h2>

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



   {filteredProducts.map((data)=>{
    
    return(

    <ProductCard2

   key={data.id}
    id={data.id}
    name={data.name}
    price={data.price}
    originalPrice={data.originalPrice}
    discount={data.discount}
    rating={data.rating}
    image={data.image}
    isBestSeller={data.isBestSeller}

   onAddToCart={() => handleAddToCart(data)}
    isWishListed={WishListed.includes(data.id)}
    OnToggleWishList={() => handleToggleWishlist(data.id)}

    serch={search}
    
   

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

    </div>
  )}
  export default Tech2
