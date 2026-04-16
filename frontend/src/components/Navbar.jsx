import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, MapPin, Menu, User, ChevronDown } from 'lucide-react';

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
        <Link to="/" className="nav-logo">EXCELLENCE<span>.store</span></Link>

        {/* Delivery Location */}
        <div className="nav-address">
          <MapPin size={18} />
          <div>
            <small>Deliver to</small>
            <strong>Mumbai 400001</strong>
          </div>
        </div>

        {/* Search */}
        <form className="nav-search" onSubmit={onSearch}>
          <div className="search-cat">
            All Collections <ChevronDown size={14} style={{ marginLeft: '4px' }} />
          </div>
          <input
            type="text"
            placeholder="Search for premium products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <Search size={22} />
          </button>
        </form>

        {/* Right tools */}
        <div className="nav-tools">
          <div className="nav-tool">
            <small>Hello, Namith</small>
            <strong style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              Account <ChevronDown size={14} />
            </strong>
          </div>
          <Link to="/orders" className="nav-tool">
            <small>View</small>
            <strong>Orders</strong>
          </Link>
          <Link to="/cart" className="nav-cart-btn">
            <ShoppingCart size={28} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            <strong>Cart</strong>
          </Link>
        </div>
      </nav>

      {/* Secondary bar */}
      <div className="nav-secondary">
        <button className="nav-menu-btn" onClick={() => navigate('/')}>
          <Menu size={20} />
          <strong>All</strong>
        </button>
        <Link to="/?search=Laptops">Laptops</Link>
        <Link to="/?search=Phones">Smartphones</Link>
        <Link to="/?search=Audio">Audio Gear</Link>
        <Link to="/?search=Home">Home Essentials</Link>
        <Link to="/wishlist">My Wishlist</Link>
        <Link to="/orders">History</Link>
      </div>
    </header>
  );
};

export default Navbar;
