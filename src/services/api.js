const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const API_URL = API_BASE_URL;

// Fetch all products from the backend.
export const getProducts = async () => {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error('Unable to fetch products from the server.');
  }

  const data = await response.json();

  return data.products;
};
