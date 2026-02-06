// src/components/Cart.jsx
import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import '../App.css'; // Ensure styles are loaded

const Cart = () => {
  const { cart, removeFromCart } = useCart();

  // Calculate Total Price
  const totalPrice = cart.reduce((total, item) => total + parseFloat(item.price), 0);

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <h2 style={{ color: 'var(--primary-color)', marginBottom: '30px' }}>Your Shopping Cart</h2>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', background: 'white', borderRadius: '8px' }}>
          <p style={{ fontSize: '1.2rem', color: '#666' }}>Your cart is empty. ☕</p>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Go to Shop
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img 
                  src={item.image_url || "https://via.placeholder.com/100"} 
                  alt={item.name} 
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }}
                />
                <div style={{ flex: 1, marginLeft: '15px' }}>
                  <h4 style={{ margin: '0 0 5px 0' }}>{item.name}</h4>
                  <p style={{ margin: 0, color: '#666' }}>{item.origin}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 'bold', color: 'var(--secondary-color)' }}>${parseFloat(item.price).toFixed(2)}</p>
                  <button 
                    onClick={() => removeFromCart(index)}
                    className="btn btn-danger" 
                    style={{ padding: '5px 10px', fontSize: '0.8rem', marginTop: '5px' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div style={{ background: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <h3>Order Summary</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', margin: '15px 0' }}>
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', margin: '15px 0' }}>
                <span>Tax (5%)</span>
                <span>${(totalPrice * 0.05).toFixed(2)}</span>
              </div>
              <hr />
              <div style={{ display: 'flex', justifyContent: 'space-between', margin: '15px 0', fontSize: '1.2rem', fontWeight: 'bold' }}>
                <span>Total</span>
                <span>${(totalPrice * 1.05).toFixed(2)}</span>
              </div>
              <button className="btn-submit-admin" style={{ width: '100%' }}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;