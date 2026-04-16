import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, MapPin, Menu } from 'lucide-react';

const Navbar = ({ cartCount }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/?search=${encodeURIComponent(query.trim())}`);
    else navigate('/');
  };

  return (
    <header className="amz-header">
      <nav className="nav-primary">
        {/* Logo */}
        <Link to="/" className="nav-logo">amazon<span>.in</span></Link>

        {/* Delivery Location */}
        <div className="nav-address">
          <MapPin size={16} />
          <div>
            <small>Deliver to Namith</small>
            <strong>Mumbai 400001</strong>
          </div>
        </div>

        {/* Search */}
        <form className="nav-search" onSubmit={onSearch}>
          <div className="search-cat">All</div>
          <input
            type="text"
            placeholder="Search Amazon.in"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <Search size={20} color="#333" />
          </button>
        </form>

        {/* Right tools */}
        <div className="nav-tools">
          <div className="nav-tool">
            <small>Hello, Namith</small>
            <strong>Account &amp; Lists</strong>
          </div>
          <Link to="/orders" className="nav-tool">
            <small>Returns</small>
            <strong>&amp; Orders</strong>
          </Link>
          <Link to="/cart" className="nav-cart-btn">
            <div style={{ position: 'relative' }}>
              <ShoppingCart size={32} />
              <span className="cart-badge">{cartCount > 0 ? cartCount : 0}</span>
            </div>
            <strong>Cart</strong>
          </Link>
        </div>
      </nav>

      {/* Secondary bar */}
      <div className="nav-secondary">
        <button onClick={() => navigate('/')}><Menu size={16} />&nbsp;All</button>
        <Link to="/?search=Laptops">Laptops</Link>
        <Link to="/?search=Phones">Smartphones</Link>
        <Link to="/?search=Audio">Audio Gear</Link>
        <Link to="/?search=Home">Home</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/wishlist">Wishlist</Link>
      </div>
    </header>
  );
};

export default Navbar;
