// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 
import { CoffeeProvider, useCoffee } from './context/CoffeeContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Layout/Navbar';
import Home from './components/Layout/Home';
import ProductList from './components/Product/ProductList';
import ProductForm from './components/Product/ProductForm';
import Cart from './components/Cart'; // 1. Import the Cart component

// Wrapper component to consume context easily inside routes
const AppContent = () => {
  const { loading } = useCoffee();

  if (loading) return <div className="loading">Loading Coffee R Us...</div>;

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Shop Route */}
        <Route path="/shop" element={<ProductList isShop={true} />} />
        
        {/* Admin Routes */}
        <Route path="/products" element={<ProductList isShop={false} />} />
        <Route path="/products/new" element={<ProductForm />} />
        <Route path="/products/edit/:id" element={<ProductForm />} />
        
        {/* NEW: Cart Route */}
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <CoffeeProvider>
      {/* Wrap the App in CartProvider so Navbar and ProductList can access the cart */}
      <CartProvider>
        <Router>
          <div className="app-container">
            <AppContent />
          </div>
        </Router>
      </CartProvider>
    </CoffeeProvider>
  );
}

export default App;