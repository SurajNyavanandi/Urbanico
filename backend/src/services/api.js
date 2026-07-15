import axios from 'axios';

// Update this to your backend URL
const API_BASE_URL = 'http://192.168.1.41:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add token to headers if it exists
api.interceptors.request.use(
  async (config) => {
    try {
      const token = localStorage.getItem('token'); // Use localStorage for backend
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error adding token to request:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      return error.response.data;
    }
    return {
      success: false,
      message: error.message || 'Network error',
    };
  }
);

export const apiService = {
  // Send OTP
  sendOTP: async (email) => {
    try {
      const normalizedEmail = email.toLowerCase().trim();
      const response = await api.post('/auth/send-otp', {
        email: normalizedEmail,
      });
      return response;
    } catch (error) {
      console.error('Send OTP error:', error);
      throw error;
    }
  },

  // Verify OTP
  verifyOTP: async (email, otp) => {
    try {
      const normalizedEmail = email.toLowerCase().trim();
      const response = await api.post('/auth/verify-otp', {
        email: normalizedEmail,
        otp: otp.toString(),
      });
      return response;
    } catch (error) {
      console.error('Verify OTP error:', error);
      throw error;
    }
  },

  // Get user profile
  getUserProfile: async (email) => {
    try {
      const normalizedEmail = email.toLowerCase().trim();
      const response = await api.post('/auth/profile', {
        email: normalizedEmail,
      });
      return response;
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  },
};

export const api = apiService;