import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (username, email, password) =>
    apiClient.post('/auth/register', { username, email, password }),
  login: (email, password) =>
    apiClient.post('/auth/login', { email, password }),
};

export const productService = {
  getAllProducts: () => apiClient.get('/products/all'),
  getProductById: (id) => apiClient.get(`/products/${id}`),
  getProductsByCategory: (category) =>
    apiClient.get(`/products/category/${category}`),
};

export default apiClient;
