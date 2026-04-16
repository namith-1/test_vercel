import React from 'react';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product.id);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToWishlist(product.id);
  };

  return (
    <div className="pcard">
      <Link to={`/product/${product.id}`} className="pcard-link">
        <div className="pcard-img-wrap">
          <img src={product.imageUrl} alt={product.name} className="pcard-img" />
        </div>
        
        <div className="pcard-info">
          <div className="pcard-header">
            <span className="pcard-brand">{product.brand}</span>
            <button onClick={handleWishlist} className="btn-wishlist">
              <Heart size={18} />
            </button>
          </div>
          
          <h3 className="pcard-name">{product.name}</h3>
          
          <div className="pcard-stars">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < Math.floor(product.rating) ? "var(--accent)" : "none"} 
                stroke={i < Math.floor(product.rating) ? "var(--accent)" : "#adb5bd"} 
              />
            ))}
            <span className="pcard-reviews">({product.numReviews.toLocaleString()})</span>
          </div>

          <div className="pcard-price">
            <span className="curr">$</span>
            <span className="main">{Math.floor(product.price).toLocaleString()}</span>
            <span className="frac">{(product.price % 1).toFixed(2).substring(2)}</span>
          </div>
        </div>

        <button onClick={handleAdd} className="btn-add">
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </Link>
    </div>
  );
};

export default ProductCard;
