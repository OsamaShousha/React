
import React from 'react'
import "./tech.css"


const ProductCard = ({
    name,
price,
originalPrice,
discount,
image,
rating,
isBestSeller
}


) => {

  


  return (
    <div className='product-card'>
        {/* Discount Badge */}

        {discount && <span className='discount-badge'>{discount}</span>}

        {/* Product Image */}
       



       <div className="image-container">
        <img src={image} alt="" className="product-image" />
       </div>

       {/* Content */}

       <div className="card-content">
        <h3 className="product-name">{name}</h3>

        {/* Rating */}
        <div className="rating">
            <span className="stars">⭐⭐⭐⭐⭐</span>
        

            <span className="rating-value">{rating}</span>
            
           { isBestSeller && <span className="bestseller-tag">{rating}</span>}

        </div>
   {/* Price */}
        <div className="price-row">
             <span className="price">{price}</span>
             {originalPrice && (
                  <span className="original-price">${originalPrice}</span>
             )}
       </div>

         {/* button */}
       
       <button className="add-btn">Add to Cart</button>
       </div>
    </div>
  );
}

export default ProductCard