import axios from 'axios';

// API Configuration
const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) 
  ? import.meta.env.VITE_API_URL 
  : 'http://localhost:5000/api';

console.log('📡 API Base URL:', API_BASE_URL);

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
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

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', response.config.url, response.data);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.config?.url, error.response?.data || error.message);
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (data: { name: string; email: string; password: string }) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
  
  login: async (data: { email: string; password: string }) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },
  
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
  
  updateProfile: async (data: { name?: string; bio?: string; favoriteGenres?: string[] }) => {
    const response = await api.put('/auth/updateprofile', data);
    return response.data;
  },
  
  updatePassword: async (data: { currentPassword: string; newPassword: string }) => {
    const response = await api.put('/auth/updatepassword', data);
    return response.data;
  },
};

// Books API
export const booksAPI = {
  getBooks: async (params?: {
    genre?: string;
    year?: number;
    sortBy?: string;
    page?: number;
    limit?: number;
  }) => {
    const response = await api.get('/books', { params });
    return response.data;
  },
  
  getBook: async (id: string) => {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },
  
  createBook: async (data: {
    title: string;
    author: string;
    description: string;
    genre: string;
    year: number;
    coverUrl?: string;
    isbn?: string;
    publisher?: string;
    pageCount?: number;
    language?: string;
  }) => {
    const response = await api.post('/books', data);
    return response.data;
  },
  
  updateBook: async (id: string, data: {
    title?: string;
    author?: string;
    description?: string;
    genre?: string;
    year?: number;
    coverUrl?: string;
    isbn?: string;
    publisher?: string;
    pageCount?: number;
    language?: string;
  }) => {
    const response = await api.put(`/books/${id}`, data);
    return response.data;
  },
  
  deleteBook: async (id: string) => {
    const response = await api.delete(`/books/${id}`);
    return response.data;
  },
  
  searchBooks: async (query: string, params?: { page?: number; limit?: number }) => {
    const response = await api.get(`/books/search/${query}`, { params });
    return response.data;
  },
};

// Reviews API
export const reviewsAPI = {
  getReviews: async (params?: {
    bookId?: string;
    userId?: string;
    page?: number;
    limit?: number;
  }) => {
    const response = await api.get('/reviews', { params });
    return response.data;
  },
  
  getReview: async (id: string) => {
    const response = await api.get(`/reviews/${id}`);
    return response.data;
  },
  
  createReview: async (data: {
    bookId: string;
    rating: number;
    comment: string;
  }) => {
    const response = await api.post('/reviews', data);
    return response.data;
  },
  
  updateReview: async (id: string, data: {
    rating: number;
    comment: string;
  }) => {
    const response = await api.put(`/reviews/${id}`, data);
    return response.data;
  },
  
  deleteReview: async (id: string) => {
    const response = await api.delete(`/reviews/${id}`);
    return response.data;
  },
  
  toggleLike: async (id: string) => {
    const response = await api.post(`/reviews/${id}/like`);
    return response.data;
  },
};

// Users API
export const usersAPI = {
  getUsers: async (params?: { page?: number; limit?: number }) => {
    const response = await api.get('/users', { params });
    return response.data;
  },
  
  getUser: async (id: string) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },
  
  getUserBooks: async (id: string, params?: { page?: number; limit?: number }) => {
    const response = await api.get(`/users/${id}/books`, { params });
    return response.data;
  },
  
  getUserReviews: async (id: string, params?: { page?: number; limit?: number }) => {
    const response = await api.get(`/users/${id}/reviews`, { params });
    return response.data;
  },
};

export default api;
