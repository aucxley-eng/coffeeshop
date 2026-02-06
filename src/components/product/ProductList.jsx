// src/components/Product/ProductList.jsx
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCoffee } from '../../context/CoffeeContext';

const ProductList = ({ isShop = false }) => {
  const { coffees, deleteCoffee, loading } = useCoffee();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef(null);

  // Focus search input on load
  React.useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  if (loading) return <div className="container">Loading...</div>;

  const filteredCoffees = coffees.filter((coffee) =>
    coffee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    coffee.origin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container product-list" style={{ marginTop: '40px' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2>{isShop ? "Our Collection" : "Inventory Management"}</h2>
        
        {/* Only show 'Add New' button in Admin Mode */}
        {!isShop && (
          <Link to="/products/new" className="btn btn-primary">Add New Coffee</Link>
        )}
      </div>

      {/* Search Bar */}
      <input
        ref={inputRef}
        type="text"
        placeholder={isShop ? "Find your perfect roast..." : "Search inventory..."}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ 
          width: '100%', padding: '15px', 
          marginBottom: '40px', borderRadius: '30px', 
          border: '1px solid #ddd', fontSize: '1rem', 
          boxShadow: '0 4px 10px rgba(0,0,0,0.05)', outline: 'none'
        }}
      />

      {/* Product Grid */}
      <div className="product-grid">
        {filteredCoffees.length > 0 ? (
          filteredCoffees.map((coffee) => (
            <div key={coffee.id} className="product-card">
              
              {/* Image Section */}
              <div className="card-image-wrapper">
                <img 
                  // Fixed: Using image_url to match db.json
                  src={coffee.image_url || "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600"} 
                  alt={coffee.name} 
                  className="card-image"
                />
              </div>

              {/* Text Content */}
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3>{coffee.name}</h3>
                <p className="category">{coffee.origin} • {coffee.roast || 'Medium'}</p>
                <p className="price-tag">${parseFloat(coffee.price).toFixed(2)}</p>
                
                {/* Actions Section */}
                <div className="card-actions">
                  
                  {/* CUSTOMER VIEW */}
                  {isShop && (
                    <button className="btn btn-primary" style={{ width: '100%' }}>
                      Add to Cart
                    </button>
                  )}

                  {/* ADMIN VIEW */}
                  {!isShop && (
                    <>
                      <Link to={`/products/edit/${coffee.id}`} className="btn btn-secondary">
                        Edit
                      </Link>
                      <button 
                        onClick={() => {
                          if(window.confirm(`Are you sure you want to delete ${coffee.name}?`)) {
                            deleteCoffee(coffee.id);
                          }
                        }} 
                        className="btn btn-danger"
                      >
                        Delete
                      </button>
                    </>
                  )}
                  
                </div>
              </div>
            </div>
          ))
        ) : (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#777' }}>
            No coffees found matching "{searchTerm}".
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductList;