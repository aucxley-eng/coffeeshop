// src/components/Layout/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import '../../App.css';

const Navbar = () => {
  const location = useLocation();
  const { cartCount } = useCart();

  const getLinkClass = (path, type = 'default') => {
    let isActive = false;

    // Admin logic
    if (path === '/products') {
      isActive = location.pathname.startsWith('/products');
    } else {
      isActive = location.pathname === path;
    }

    // Base class
    let classes = 'nav-btn';

    // Active class
    if (isActive) classes += ' active';

    // Special styles
    if (type === 'shop') classes += ' shop-highlight';
    if (type === 'admin') classes += ' admin-link';

    return classes;
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">
          Coffee R Us
        </Link>
      </div>

      <div className="nav-links">
        {/* Standard Button */}
        <Link to="/" className={getLinkClass('/', 'default')}>
          Home
        </Link>

        {/* Highlighted Button */}
        <Link to="/shop" className={getLinkClass('/shop', 'shop')}>
          Shop
        </Link>

        {/* Ghost Button */}
        <Link to="/products" className={getLinkClass('/products', 'admin')}>
          Admin Portal
        </Link>

        {/* --- UPDATED: Cart Icon with Badge (Clickable) --- */}
        <Link 
          to="/cart" 
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', marginLeft: '15px' }}
        >
          <span style={{ fontSize: '1.4rem', cursor: 'pointer' }}>🛒</span>
          
          {/* The Badge (Only shows if count > 0) */}
          {cartCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-5px',
              right: '-10px',
              backgroundColor: 'var(--btn-pink)', // Matches your Pink theme
              color: 'var(--primary-color)',     // Dark Coffee text
              borderRadius: '50%',
              width: '22px',
              height: '22px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              border: '2px solid var(--primary-color)', // Matches navbar background
              zIndex: 10
            }}>
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;