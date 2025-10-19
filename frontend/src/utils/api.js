import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_URL = `${BACKEND_URL}/api`;

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// Destination APIs
export const destinationAPI = {
  getAll: (params) => api.get('/destinations', { params }),
  getOne: (id) => api.get(`/destinations/${id}`),
};

// Tour APIs
export const tourAPI = {
  getAll: (params) => api.get('/tours', { params }),
  getOne: (id) => api.get(`/tours/${id}`),
};

// Booking APIs
export const bookingAPI = {
  create: (data) => api.post('/bookings', data),
  getUserBookings: () => api.get('/bookings/user'),
};

// Testimonial APIs
export const testimonialAPI = {
  getAll: (params) => api.get('/testimonials', { params }),
};

// Contact APIs
export const contactAPI = {
  submit: (data) => api.post('/contact', data),
};

// Newsletter APIs
export const newsletterAPI = {
  subscribe: (data) => api.post('/newsletter/subscribe', data),
};

// Blog APIs
export const blogAPI = {
  getAll: (params) => api.get('/blog', { params }),
  getOne: (id) => api.get(`/blog/${id}`),
};

export default api;