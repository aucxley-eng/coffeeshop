// src/components/Layout/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  // High-quality coffee background
  const heroImage = "https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1920&auto=format&fit=crop";

  return (
    <div 
      className="hero-section"
      style={{
        // FIX: Darker gradient overlay (85% opacity) for better text readability
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.6)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '90vh', /* Slightly shorter than full screen to let content breathe */
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        textAlign: 'center',
        margin: 0,
        paddingLeft: '20px',
        paddingRight: '20px'
      }}
    >
      {/* FIX: Removed "Coffee R Us" to stop duplication with Navbar */}
      <h1 style={{ 
        fontSize: '4.5rem', 
        marginBottom: '10px', 
        textShadow: '0 4px 10px rgba(0,0,0,0.8)', // Stronger shadow for pop
        fontWeight: '800',
        letterSpacing: '-1px'
      }}>
        Fresh Roasted Daily
      </h1>
      
      <p style={{ 
        fontSize: '1.5rem', 
        marginBottom: '50px', 
        textShadow: '0 2px 5px rgba(0,0,0,0.8)',
        maxWidth: '600px',
        lineHeight: '1.5'
      }}>
        Experience the finest single-origin beans, roasted to perfection.
      </p>

      {/* FIX: Changed button to "Soft Pink/Salmon" for high contrast and hierarchy */}
      <Link 
        to="/shop" 
        className="btn btn-cta" // Using a new CTA class
        style={{
          backgroundColor: '#D48C95', // Soft Pink/Salmon
          color: '#3E2723', // Dark Coffee text (High Contrast!)
          padding: '18px 45px',
          fontSize: '1.2rem',
          fontWeight: 'bold',
          borderRadius: '50px',
          textDecoration: 'none',
          boxShadow: '0 10px 25px rgba(0,0,0,0.3)', // Lift effect
          transition: 'transform 0.2s'
        }}
        onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
      >
        Explore Shop
      </Link>
    </div>
  );
};

export default Home;