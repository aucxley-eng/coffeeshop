// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { CoffeeProvider } from './context/CoffeeContext';
import { CartProvider } from './context/CartContext'; // Import CartProvider
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CoffeeProvider>
      <CartProvider> {/* Wrap App here */}
        <App />
      </CartProvider>
    </CoffeeProvider>
  </React.StrictMode>,
);