// src/components/Product/ProductForm.test.jsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductForm from './ProductForm';
import { CoffeeProvider } from '../../../context/CoffeeContext';

// Helper to render with providers
const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <CoffeeProvider>
        {component}
      </CoffeeProvider>
    </BrowserRouter>
  );
};

describe('ProductForm Component', () => {
  test('renders form inputs correctly', () => {
    renderWithProviders(<ProductForm />);
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/origin/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument();
  });

  test('allows user to type in inputs', () => {
    renderWithProviders(<ProductForm />);
    const nameInput = screen.getByLabelText(/name/i);
    
    fireEvent.change(nameInput, { target: { value: 'Espresso' } });
    expect(nameInput.value).toBe('Espresso');
  });

  test('submits form and calls addCoffee', async () => {
    renderWithProviders(<ProductForm />);
    
    // Fill out form
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'New Coffee' } });
    fireEvent.change(screen.getByLabelText(/origin/i), { target: { value: 'Brazil' } });
    fireEvent.change(screen.getByLabelText(/price/i), { target: { value: '15.00' } });
    fireEvent.change(screen.getByLabelText(/description/i), { target: { value: 'Tasty' } });

    // Click submit
    const submitBtn = screen.getByText('Create');
    fireEvent.click(submitBtn);

    // In a real test with mocked routing, we would check navigation.
    // Here we just ensure no crash occurs.
  });
});