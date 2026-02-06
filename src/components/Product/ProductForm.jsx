// src/components/Product/ProductForm.jsx
import React, { useState, useEffect, useId } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCoffee } from '../../context/CoffeeContext';

const ProductForm = () => {
  const { addCoffee, updateCoffee, coffees } = useCoffee();
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  // Unique IDs for accessibility
  const nameId = useId();
  const priceId = useId();
  const originId = useId();
  const descId = useId();
  const imgUrlId = useId();

  const [formData, setFormData] = useState({
    name: '',
    origin: '',
    price: '',
    roast: 'Medium',
    description: '',
    image_url: '' // Added to support uploading photos
  });

  // State for Validation Errors
  const [errors, setErrors] = useState({});

  // Populate form if editing
  useEffect(() => {
    if (isEditing) {
      const coffeeToEdit = coffees.find(c => c.id == id);
      if (coffeeToEdit) {
        setFormData(coffeeToEdit);
      }
    }
  }, [id, coffees, isEditing]);

  // Validation Logic
  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = "Coffee Name is required";
    if (!formData.origin.trim()) newErrors.origin = "This field is required and must be a string";
    if (!formData.price) newErrors.price = "Price must be a valid number";
    if (!formData.description.trim()) newErrors.description = "Description cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error for this field as user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validate()) {
      const payload = { 
        ...formData, 
        price: parseFloat(formData.price) 
      };

      if (isEditing) {
        await updateCoffee(payload);
      } else {
        await addCoffee(payload);
      }
      navigate(isEditing ? '/products' : '/admin'); // Go back to admin list
    }
  };

  // Reusable Input Component with Error Handling
  const InputField = ({ label, id, name, type = "text", value, helperText, error }) => (
    <div className="input-wrapper">
      <label htmlFor={id} className="input-label">{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={handleChange}
        className={error ? "input-error" : ""} // Adds red border if error exists
        style={{ 
          width: '100%', padding: '12px', 
          border: '1px solid #ccc', borderRadius: '4px', 
          fontSize: '1rem', outline: 'none', boxSizing: 'border-box'
        }}
        placeholder="Type here"
      />
      <span className="assistive-text">{helperText}</span>
      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span> {error}
        </div>
      )}
    </div>
  );

  return (
    <div className="container" style={{ marginTop: '40px' }}>
      <div className="form-container">
        {/* Title as requested in prompt */}
        <h2 style={{ textAlign: 'center', color: 'var(--primary-color)', marginBottom: '30px' }}>
          {isEditing ? 'Edit Product' : 'Component'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          
          <InputField 
            label="Coffee Name" 
            id={nameId} 
            name="name" 
            value={formData.name} 
            helperText="Enter the full name of the coffee product."
            error={errors.name}
          />

          <div className="form-group">
            <label htmlFor={imgUrlId} className="input-label">Image URL</label>
            <input 
              id={imgUrlId}
              name="image_url"
              type="text"
              value={formData.image_url}
              onChange={handleChange}
              placeholder="https://..."
              style={{ width: '100%', padding: '12px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <span className="assistive-text">Paste a link to a coffee image (optional).</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <InputField 
              label="Origin" 
              id={originId} 
              name="origin" 
              value={formData.origin} 
              helperText="Country or region of origin."
              error={errors.origin} // This will show the Red Error
            />
            
            <InputField 
              label="Price" 
              id={priceId} 
              name="price" 
              type="number" 
              step="0.01"
              value={formData.price} 
              helperText="Price in USD."
              error={errors.price}
            />
          </div>

          <div className="form-group">
            <label htmlFor={descId} className="input-label">Description</label>
            <textarea
              id={descId}
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className={errors.description ? "input-error" : ""}
              style={{ 
                width: '100%', padding: '12px', 
                border: '1px solid #ccc', borderRadius: '4px', 
                fontSize: '1rem', resize: 'vertical', outline: 'none'
              }}
              placeholder="Describe the flavor profile..."
            ></textarea>
            {errors.description && (
              <div className="error-message">
                <span className="error-icon">⚠️</span> {errors.description}
              </div>
            )}
          </div>

          <button type="submit" className="btn-submit-admin">
            Submit
          </button>
          
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <Link to="/products" style={{ color: '#666', fontSize: '0.9rem', textDecoration: 'none' }}>
              Cancel
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ProductForm;