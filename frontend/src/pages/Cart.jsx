import React, { useState, useEffect } from 'react';
import { cartApi, orderApi } from '../api/api';
import { Trash2, Plus, Minus } from 'lucide-react';

const Cart = ({ onCartUpdate }) => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState('123 Amazon Lane, Mumbai, Maharashtra 400001');
  const [orderSuccess, setOrderSuccess] = useState(false);

  const fetchCart = async () => {
    try {
      const response = await cartApi.get();
      setCart(response.data);
      onCartUpdate(response.data.cartItems.reduce((acc, item) => acc + item.quantity, 0));
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleUpdateQuantity = async (itemId, newQuantity) => {
    try {
      await cartApi.updateItem(itemId, newQuantity);
      fetchCart();
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await cartApi.removeItem(itemId);
      fetchCart();
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const handleCheckout = async () => {
    try {
      await orderApi.place(address);
      setOrderSuccess(true);
      onCartUpdate(0);
    } catch (error) {
      console.error('Error placing order:', error);
    }
  };

  if (loading) return <div style={{ padding: '20px' }}>Loading cart...</div>;

  if (orderSuccess) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', background: 'white', margin: '20px' }}>
        <h2 style={{ color: '#067306' }}>✓ Order Placed Successfully!</h2>
        <p>Your items will be delivered to {address}</p>
        <button className="btn-primary" style={{ marginTop: '20px', width: 'auto', padding: '10px 40px' }} onClick={() => window.location.href = '/'}>
          Continue Shopping
        </button>
      </div>
    );
  }

  const items = cart?.cartItems || [];
  const total = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="cart-page">
      <div className="cart-items-section">
        <h1 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px' }}>Shopping Cart</h1>
        {items.length === 0 ? (
          <div style={{ padding: '40px 0' }}>
            <h2>Your Amazon Cart is empty.</h2>
            <p>Check your Saved for later items or continue shopping.</p>
          </div>
        ) : (
          items.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.product.imageUrl} alt={item.product.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3 className="product-name">{item.product.name}</h3>
                <p style={{ color: '#007600', fontSize: '12px' }}>In Stock</p>
                <div className="quantity-controls">
                  <button className="quantity-btn" onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>
                    {item.quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                  </button>
                  <span>{item.quantity}</span>
                  <button className="quantity-btn" onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>
                    <Plus size={14} />
                  </button>
                  <span style={{ color: '#007185', fontSize: '13px', cursor: 'pointer', marginLeft: '10px' }} onClick={() => handleRemove(item.id)}>Delete</span>
                </div>
              </div>
              <div className="cart-item-price">
                ${item.product.price.toFixed(2)}
              </div>
            </div>
          ))
        )}
        {items.length > 0 && (
          <div style={{ textAlign: 'right', marginTop: '15px', fontSize: '18px' }}>
            Subtotal ({items.length} items): <strong>${total.toFixed(2)}</strong>
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="cart-summary-section">
          <div style={{ marginBottom: '15px' }}>
            <span style={{ color: '#007600', fontSize: '12px' }}>✓ Your order qualifies for FREE Shipping</span>
          </div>
          <div style={{ fontSize: '18px', marginBottom: '20px' }}>
            Subtotal: <strong>${total.toFixed(2)}</strong>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold' }}>Shipping Address:</label>
            <textarea 
              value={address} 
              onChange={(e) => setAddress(e.target.value)}
              style={{ width: '100%', padding: '5px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
              rows="3"
            />
          </div>
          <button className="btn-primary" onClick={handleCheckout}>
            Proceed to Buy
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
