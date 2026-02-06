// src/services/api.js

const API_URL = "http://localhost:3001/coffee";

export const coffeeApi = {
  
  // READ (GET)
  fetchCoffees: async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }
    return response.json();
  },

  // CREATE (POST)
  addCoffee: async (coffee) => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(coffee),
    });
    return response.json();
  },

  // UPDATE (PATCH)
  updateCoffee: async (coffee) => {
    const response = await fetch(`${API_URL}/${coffee.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(coffee),
    });
    return response.json();
  },

  // DELETE (DELETE)
  deleteCoffee: async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  },
};