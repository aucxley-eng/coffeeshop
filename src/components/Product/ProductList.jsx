// src/components/Product/ProductList.jsx
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCoffee } from '../../context/CoffeeContext';
import { useCart } from '../../context/CartContext'; // 1. Import Cart Hook

const ProductList = ({ isShop = false }) => {
  const { coffees, deleteCoffee, loading } = useCoffee();
  const { addToCart } = useCart(); // 2. Destructure addToCart
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All'); 
  const inputRef = useRef(null);

  React.useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  if (loading) return <div className="container">Loading...</div>;

  // 1. Filter by Search Term
  let filteredCoffees = coffees.filter((coffee) =>
    coffee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    coffee.origin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 2. Filter by Location (Only if not "All")
  if (isShop && selectedLocation !== 'All') {
    filteredCoffees = filteredCoffees.filter(coffee => coffee.origin === selectedLocation);
  }

  // Helper to get unique locations for the sidebar
  const locations = ['All', ...new Set(coffees.map(c => c.origin))];

  return (
    <div className="container product-list">
      
      {/* ADMIN MODE: Keep existing layout */}
      {!isShop && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <h2>Inventory Management</h2>
            <Link to="/products/new" className="btn btn-primary">Add New Coffee</Link>
          </div>

          <input
            ref={inputRef}
            type="text"
            placeholder="Search inventory..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '15px', marginBottom: '40px', borderRadius: '30px', border: '1px solid #ddd', fontSize: '1rem' }}
          />
        </>
      )}

      {/* SHOP MODE: Use the new Sidebar Layout */}
      {isShop && (
        <div className="shop-layout">
          
          {/* LEFT: Sidebar */}
          <aside className="shop-sidebar">
            <h3>Search</h3>
            <input
              ref={inputRef}
              type="text"
              placeholder="Find your roast..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="sidebar-search"
            />

            <h3 style={{ marginTop: '30px' }}>Filter by Origin</h3>
            <ul className="location-list">
              {locations.map((loc) => (
                <li 
                  key={loc} 
                  onClick={() => setSelectedLocation(loc)}
                  className={selectedLocation === loc ? 'active' : ''}
                >
                  {loc}
                  {selectedLocation === loc && <span>✓</span>}
                </li>
              ))}
            </ul>
          </aside>

          {/* RIGHT: Product Grid */}
          <main className="shop-main">
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0 }}>Our Collection</h2>
              <span style={{ color: '#aaa' }}>Showing {filteredCoffees.length} items</span>
            </div>

            <div className="product-grid">
              {filteredCoffees.length > 0 ? (
                filteredCoffees.map((coffee) => (
                  <div key={coffee.id} className="product-card">
                    <div className="card-image-wrapper">
                      <img 
                        src={coffee.image_url || "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600"} 
                        alt={coffee.name} 
                        className="card-image"
                      />
                    </div>
                    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <h3>{coffee.name}</h3>
                      <p className="category">{coffee.origin} • {coffee.roast || 'Medium'}</p>
                      <p className="price-tag">${parseFloat(coffee.price).toFixed(2)}</p>
                      <div className="card-actions">
                        <button 
                          className="btn btn-primary" 
                          style={{ width: '100%' }}
                          onClick={() => addToCart(coffee)} // 3. Connect the button
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#777' }}>
                  No coffees found.
                </p>
              )}
            </div>
          </main>

        </div>
      )}
    </div>
  );
};

export default ProductList;