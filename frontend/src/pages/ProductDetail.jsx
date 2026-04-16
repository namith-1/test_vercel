import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Zap, Star, Heart, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { productApi, cartApi, orderApi, wishlistApi } from '../api/api';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productApi.getById(id);
        const data = response.data;
        data.images = JSON.parse(data.images || "[]");
        data.specifications = JSON.parse(data.specifications || "{}");
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleBuyNow = async () => {
    try {
      await cartApi.addItem(product.id, 1);
      navigate('/cart');
    } catch (err) {
      console.error(err);
    }
  };

  const handleWishlist = async () => {
    try {
      await wishlistApi.addItem(product.id);
      alert('Saved to Wishlist!');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading Details...</div>;
  if (!product) return <div style={{ padding: '40px', textAlign: 'center' }}>Product not found</div>;

  const images = product.images.length > 0 ? product.images : [product.imageUrl];

  return (
    <div className="detail-page" style={{ padding: '20px', maxWidth: '1500px', margin: '0 auto', background: 'white', display: 'flex', gap: '30px' }}>
      {/* Left: Images */}
      <div className="detail-images" style={{ flex: '1.2', position: 'sticky', top: '80px', height: 'fit-content' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <div className="thumb-list" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {images.map((img, i) => (
              <img 
                key={i} 
                src={img} 
                onMouseEnter={() => setActiveImg(i)}
                style={{ width: '40px', height: '40px', objectFit: 'contain', border: i === activeImg ? '2px solid #e77600' : '1px solid #ddd', cursor: 'pointer', borderRadius: '2px' }}
              />
            ))}
          </div>
          <div className="main-img-container" style={{ flex: 1, border: '1px solid #eee', padding: '10px', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={images[activeImg]} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
          </div>
        </div>
      </div>

      {/* Middle: Info */}
      <div className="detail-info" style={{ flex: '2' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '500', marginBottom: '10px' }}>{product.brand} {product.name}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', color: '#007185' }}>
          <div style={{ display: 'flex' }}>
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "#ffa41c" : "none"} color="#ffa41c" />)}
          </div>
          <span style={{ fontSize: '14px' }}>{product.numReviews} ratings</span>
        </div>

        <hr style={{ border: '0.5px solid #eee', margin: '20px 0' }} />

        <div className="price-tag" style={{ marginBottom: '15px' }}>
          <span style={{ fontSize: '14px', color: '#cc0c39' }}>-15%</span>
          <span style={{ fontSize: '28px', fontWeight: '500', margin: '0 10px' }}>
            <span style={{ fontSize: '14px', verticalAlign: 'super' }}>$</span>
            {product.price.toLocaleString()}
          </span>
        </div>
        
        <p style={{ fontSize: '14px', color: '#565959', marginBottom: '20px' }}>Inclusive of all taxes</p>

        <div className="detail-description" style={{ marginBottom: '30px' }}>
          <h4 style={{ marginBottom: '10px' }}>About this item</h4>
          <p style={{ fontSize: '14px', lineHeight: '1.6' }}>{product.description}</p>
        </div>

        <div className="detail-specs">
          <h4 style={{ marginBottom: '10px' }}>Specifications</h4>
          <table style={{ width: '100%', fontSize: '14px', borderCollapse: 'collapse' }}>
            <tbody>
              {Object.entries(product.specifications).map(([key, val]) => (
                <tr key={key} style={{ borderBottom: '1px solid #f3f3f3' }}>
                  <td style={{ padding: '8px 0', fontWeight: 'bold', width: '30%' }}>{key}</td>
                  <td style={{ padding: '8px 0' }}>{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right: Buy Box */}
      <div className="detail-buy" style={{ flex: '0.8', border: '1px solid #ddd', borderRadius: '8px', padding: '20px', height: 'fit-content' }}>
        <div className="price-tag" style={{ fontSize: '24px', marginBottom: '10px' }}>
          <span style={{ fontSize: '14px', verticalAlign: 'super' }}>$</span>
          {product.price.toLocaleString()}
        </div>
        <p style={{ color: '#007600', fontWeight: 'bold', marginBottom: '5px' }}>In Stock</p>
        <p style={{ fontSize: '12px', color: '#565959', marginBottom: '20px' }}>Ships from Amazon.in</p>

        <div className="action-buttons" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button className="btn-primary" style={{ height: '40px', borderRadius: '20px' }} onClick={() => onAddToCart(product.id)}>
            <ShoppingCart size={18} style={{ marginRight: '8px' }} /> Add to Cart
          </button>
          <button className="btn-secondary" style={{ height: '40px', background: '#ffa41c', border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }} onClick={handleBuyNow}>
            <Zap size={18} style={{ marginRight: '8px' }} fill="currentColor" /> Buy Now
          </button>
        </div>

        <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: '#007185', fontSize: '13px', cursor: 'pointer' }} onClick={handleWishlist}>
          <Heart size={16} /> Add to Wish List
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
