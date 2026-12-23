import React from "react";

const ProductCard2 = ({
  name,
  price,
  originalPrice,
  discount,
  image,
  rating,
  isBestSeller,
  isWishListed,
  onToggleWishList,
  onAddToCart,
}) => {
  const fullStars = Math.round(rating);

  return (
    <article className="product-card">
      <div className="image-container">
        {discount && <span className="discount-badge">{discount}</span>}
        <button
          type="button"
          className={`favorite ${isWishListed ? "active" : ""}`}
          onClick={onToggleWishList}
          aria-label={isWishListed ? "Remove from wishlist" : "Add to wishlist"}
          title={isWishListed ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isWishListed ? "❤️" : "🤍"}
        </button>
        <img src={image} alt={name} className="product-image" loading="lazy" />
      </div>

      <div className="card-content">
        <div className="card-meta">
          {isBestSeller && <span className="bestseller-tag">Best Seller</span>}
        </div>

        <h3 className="product-name">{name}</h3>

        <div className="rating" aria-label={`Rated ${rating} out of 5`}>
          <span className="stars">
            {"★".repeat(fullStars)}
            {"☆".repeat(5 - fullStars)}
          </span>
          <span className="rating-value">{rating.toFixed(1)}</span>
        </div>

        <div className="price-row">
          <span className="price">${price.toLocaleString()}</span>
          {originalPrice && (
            <span className="original-price">
              ${originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button type="button" className="add-btn" onClick={onAddToCart}>
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard2;
