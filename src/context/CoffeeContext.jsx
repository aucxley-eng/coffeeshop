// src/context/CoffeeContext.jsx
import React, { createContext, useContext } from 'react';
import { useCoffeeApi } from '../hooks/useCoffeeApi';

const CoffeeContext = createContext();

export const CoffeeProvider = ({ children }) => {
  // Get the data from the custom hook
  const coffeeData = useCoffeeApi();

  return (
    <CoffeeContext.Provider value={coffeeData}>
      {children}
    </CoffeeContext.Provider>
  );
};

// FIX: Export it as 'useCoffee' so your components can import it correctly
export const useCoffee = () => useContext(CoffeeContext);