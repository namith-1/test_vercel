import React from 'react';
import { Star, Heart, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product.id);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ height: '180px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '10px' }}>
          <img src={product.imageUrl} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
        </div>
        
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: '11px', color: '#565959', fontWeight: 'bold' }}>{product.brand}</span>
          </div>
          <h3 style={{ fontSize: '14px', fontWeight: '400', margin: '4px 0', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '38px', lineHeight: '1.4' }}>
            {product.name}
          </h3>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', margin: '4px 0' }}>
            <div style={{ display: 'flex' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={13} fill={i < Math.floor(product.rating) ? "#ffa41c" : "none"} color="#ffa41c" />
              ))}
            </div>
            <span style={{ fontSize: '12px', color: '#007185' }}>{product.numReviews.toLocaleString()}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', margin: '8px 0' }}>
            <span style={{ fontSize: '12px', alignSelf: 'flex-start', marginTop: '2px' }}>$</span>
            <span style={{ fontSize: '22px', fontWeight: '700' }}>{Math.floor(product.price).toLocaleString()}</span>
            <span style={{ fontSize: '12px', alignSelf: 'flex-start', marginTop: '2px' }}>{(product.price % 1).toFixed(2).substring(2)}</span>
          </div>

          <div style={{ fontSize: '11px', color: '#565959' }}>
            FREE delivery <span style={{ fontWeight: 'bold', color: '#0f1111' }}>Tomorrow</span>
          </div>
        </div>

        <button 
          onClick={handleAdd}
          style={{ 
            marginTop: '12px',
            background: '#ffd814', 
            border: '1px solid #fcd200', 
            borderRadius: '20px', 
            padding: '6px', 
            cursor: 'pointer', 
            fontSize: '12px', 
            fontWeight: '500'
          }}
        >
          Add to Cart
        </button>
      </Link>
    </div>
  );
};

export default ProductCard;
