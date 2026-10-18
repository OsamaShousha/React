


import React from 'react';


const ProductCard2 = ({
 id, 
name,
price,
originalPrice,
discount,
image,
rating,
isBestSeller,

isWishListed,

OnToggleWishList,
onAddToCart 


}) => {

  


  return (
    <div className='product-card'>
       
        {discount && <span className='discount-badge'>{discount}</span>}
        <button className={`WishListed ${isWishListed ? "active" : ""}`}
        onClick={OnToggleWishList}>
        

        { isWishListed ? "❤️" : "🤍" }
          </button>

       <div className="image-container">
        <img src={image} alt="" className="product-image" />
       </div>

       <div className="card-content">
        <h3 className="product-name">{name}</h3>

        <div className="rating">
            <span className="stars">{"⭐".repeat(Math.floor(rating))}{"⚝".repeat(Math.floor(5-rating))}</span>
            {/* <span className="stars">{"⚝".repeat(5-rating)}</span> */}
            <span className="rating-value">{rating}</span>
           { isBestSeller && <span className="bestseller-tag">Best Seller</span>}
        
        </div>
  
        <div className="price-row">
             <span className="price">{price}</span>
             {originalPrice && (
                  <span className="original-price">${originalPrice}</span>
             )}
       </div>

       <button className="add-btn"
       onClick={onAddToCart} >Add to Cart</button>

       <button className="add-btn"
       onClick={OnToggleWishList} >{isWishListed ? "In Wishlist ❤️" : "Add to Wishlist 🤍"}</button>
       
       </div>
    </div>
  );
}

export default ProductCard2