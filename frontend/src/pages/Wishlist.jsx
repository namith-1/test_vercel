import React, { useState, useEffect } from 'react';
import { wishlistApi, cartApi } from '../api/api';
import { Trash2, ShoppingCart } from 'lucide-react';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    try {
      const response = await wishlistApi.get();
      setWishlist(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (itemId) => {
    try {
      await wishlistApi.removeItem(itemId);
      fetchWishlist();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddToCart = async (product) => {
    try {
      await cartApi.addItem(product.id, 1);
      alert('Moved to Cart!');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading your Wish List...</div>;

  const items = wishlist?.items || [];

  return (
    <div className="wishlist-page" style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ background: 'white', padding: '20px', borderRadius: '4px', border: '1px solid #ddd' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '400', borderBottom: '1px solid #ddd', paddingBottom: '15px', marginBottom: '15px' }}>Your Wish List</h1>
        
        {items.length === 0 ? (
          <div style={{ padding: '40px 0', textAlign: 'center' }}>
            <h2>Your list is empty.</h2>
            <p>Add items you're interested in and they'll show up here.</p>
          </div>
        ) : (
          items.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: '20px', padding: '15px 0', borderBottom: '1px solid #eee' }}>
              <img src={item.product.imageUrl} alt={item.product.name} style={{ width: '120px', height: '120px', objectFit: 'contain' }} />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '16px', color: '#007185' }}>{item.product.name}</h3>
                <div style={{ marginTop: '10px', fontSize: '18px', fontWeight: 'bold' }}>
                  ${item.product.price.toFixed(2)}
                </div>
                <div style={{ display: 'flex', gap: '15px', marginTop: '15px' }}>
                  <button 
                    className="btn-primary" 
                    style={{ width: 'auto', padding: '5px 15px', borderRadius: '20px', fontSize: '13px' }}
                    onClick={() => handleAddToCart(item.product)}
                  >
                    Add to Cart
                  </button>
                  <button 
                    style={{ background: 'none', border: 'none', color: '#007185', fontSize: '13px', cursor: 'pointer' }}
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Wishlist;
