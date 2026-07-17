/**
 * API Service
 * File: src/services/api.ts
 * 
 * Handles all backend API calls
 */

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.1.41:3000';

export const api = {
  // Send OTP to email
  sendOTP: async (email: string) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      return response.json();
    } catch (error) {
      console.error('Send OTP error:', error);
      throw error;
    }
  },

  // Verify OTP
  verifyOTP: async (email: string, otp: string) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      return response.json();
    } catch (error) {
      console.error('Verify OTP error:', error);
      throw error;
    }
  },

  // Get user profile
  getProfile: async (token: string) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      return response.json();
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  },

  // Logout
  logout: async (token: string) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      return response.json();
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },
};