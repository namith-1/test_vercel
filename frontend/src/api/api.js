import axios from 'axios';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor to add user ID to headers (assuming User 1 is always logged in)
api.interceptors.request.use((config) => {
  config.headers['x-user-id'] = 1; // Default User: Namith
  return config;
});

export const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  signup: (name, email, password) => api.post('/auth/signup', { name, email, password }),
};

export const productApi = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getCategories: () => api.get('/categories'),
};

export const cartApi = {
  get: () => api.get('/cart'),
  addItem: (productId, quantity = 1) => api.post('/cart/items', { productId, quantity }),
  updateItem: (itemId, quantity) => api.put(`/cart/items/${itemId}`, { quantity }),
  removeItem: (itemId) => api.delete(`/cart/items/${itemId}`),
};

export const wishlistApi = {
  get: () => api.get('/wishlist'),
  addItem: (productId) => api.post('/wishlist/items', { productId }),
  removeItem: (itemId) => api.delete(`/wishlist/items/${itemId}`),
};

export const orderApi = {
  place: (shippingAddress, items) => api.post('/orders', { shippingAddress, items }),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
};

export default api;
