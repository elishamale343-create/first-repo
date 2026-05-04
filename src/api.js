import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://ia-backend-xnh2.onrender.com',
  withCredentials: true,
});

// Add a request interceptor to attach the token if it exists in localStorage
// This is added to support instructor testing using localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
