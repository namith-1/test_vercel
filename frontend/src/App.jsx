import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import ProductDetail from './pages/ProductDetail';
import Wishlist from './pages/Wishlist';
import Toast from './components/Toast';
import { cartApi } from './api/api';
import './App.css';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [user] = useState({ id: 1, name: 'Namith', email: 'namith@amazon.com' });
  const [toast, setToast] = useState({ show: false, message: '' });

  const fetchCartCount = useCallback(async () => {
    try {
      const response = await cartApi.get();
      const count = response.data.cartItems.reduce((acc, item) => acc + item.quantity, 0);
      setCartCount(count);
    } catch (error) {
      console.error('Error fetching cart count:', error);
    }
  }, []);

  useEffect(() => {
    fetchCartCount();
  }, [fetchCartCount]);

  const handleAddToCart = async (productId) => {
    try {
      // Optimistic UI update could go here, but let's ensure the API works first
      await cartApi.addItem(productId, 1);
      await fetchCartCount(); // Refresh count immediately
      setToast({ show: true, message: 'Added to Cart' });
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Could not add to cart. Please try again.');
    }
  };

  const showToast = (message) => setToast({ show: true, message });

  return (
    <Router>
      <div className="app">
        <Navbar cartCount={cartCount} user={user} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
            <Route path="/cart" element={<Cart onCartUpdate={setCartCount} />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        
        <Toast 
          show={toast.show} 
          message={toast.message} 
          onClose={() => setToast({ ...toast, show: false })} 
        />

        <footer style={{ background: '#232f3e', color: 'white', marginTop: '40px' }}>
          <div style={{ background: '#37475a', padding: '15px', textAlign: 'center', fontSize: '13px', cursor: 'pointer' }} onClick={() => window.scrollTo(0,0)}>
            Back to top
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Get to Know Us</h4>
              <p>About Us</p><p>Careers</p>
            </div>
            <div className="footer-col">
              <h4>Connect with Us</h4>
              <p>Facebook</p><p>Twitter</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
