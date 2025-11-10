import axios from 'axios';

// API Configuration
// Ganti dengan IP address komputer Anda jika testing di device fisik
// Contoh: 'http://192.168.1.100:3000/api'
const API_BASE_URL = 'http://localhost:3000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// ============================================
// PEST ALERTS API
// ============================================

export const pestAlertsAPI = {
  // Get all pest alerts
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/pest-alerts', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get pest alert by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/pest-alerts/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Create new pest alert
  create: async (data) => {
    try {
      const response = await api.post('/pest-alerts', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Update pest alert
  update: async (id, data) => {
    try {
      const response = await api.put(`/pest-alerts/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Delete pest alert
  delete: async (id) => {
    try {
      const response = await api.delete(`/pest-alerts/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get statistics
  getStats: async () => {
    try {
      const response = await api.get('/pest-alerts/stats/summary');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

// ============================================
// WEATHER API
// ============================================

export const weatherAPI = {
  // Get all weather data
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/weather', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get latest weather by location
  getLatest: async (location) => {
    try {
      const response = await api.get(`/weather/latest/${location}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Save weather data
  save: async (data) => {
    try {
      const response = await api.post('/weather', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get weather statistics
  getStats: async (location, days = 7) => {
    try {
      const response = await api.get(`/weather/stats/${location}`, {
        params: { days },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

// ============================================
// FERTILIZER API
// ============================================

export const fertilizerAPI = {
  // Get all calculations
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/fertilizer', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get calculation by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/fertilizer/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Create new calculation
  create: async (data) => {
    try {
      const response = await api.post('/fertilizer', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Update calculation
  update: async (id, data) => {
    try {
      const response = await api.put(`/fertilizer/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Delete calculation
  delete: async (id) => {
    try {
      const response = await api.delete(`/fertilizer/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get statistics
  getStats: async () => {
    try {
      const response = await api.get('/fertilizer/stats/summary');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

// ============================================
// USERS API
// ============================================

export const usersAPI = {
  // Get all users
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/users', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get user by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Create new user
  create: async (data) => {
    try {
      const response = await api.post('/users', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Update user
  update: async (id, data) => {
    try {
      const response = await api.put(`/users/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Delete user
  delete: async (id) => {
    try {
      const response = await api.delete(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

// ============================================
// HEALTH CHECK
// ============================================

export const healthCheck = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL.replace('/api', '')}/health`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;
