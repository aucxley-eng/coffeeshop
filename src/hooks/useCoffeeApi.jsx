// src/hooks/useCoffeeApi.jsx
import { useState, useEffect } from 'react';
import { coffeeApi } from '../services/api';

// MAKE SURE THIS LINE SAYS 'export const useCoffeeApi'
export const useCoffeeApi = () => {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // GET Data on mount
  const fetchCoffees = async () => {
    try {
      setLoading(true);
      const data = await coffeeApi.fetchCoffees();
      setCoffees(data);
    } catch (err) {
      setError('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  // POST Data
  const addCoffee = async (coffeeData) => {
    await coffeeApi.addCoffee(coffeeData);
    await fetchCoffees(); // Refresh list
  };

  // PATCH Data
  const updateCoffee = async (coffeeData) => {
    await coffeeApi.updateCoffee(coffeeData);
    await fetchCoffees(); // Refresh list
  };
  
  // DELETE Data
  const deleteCoffee = async (id) => {
      await coffeeApi.deleteCoffee(id);
      await fetchCoffees();
  }

  useEffect(() => {
    fetchCoffees();
  }, []);

  return { coffees, loading, error, addCoffee, updateCoffee, deleteCoffee };
};