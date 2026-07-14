const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.1.41:3000';

export const api = {
  // Send OTP
  sendOTP: async (phoneNumber: string) => {
    const response = await fetch(`${API_URL}/api/auth/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber }),
    });
    return response.json();
  },

  // Verify OTP
  verifyOTP: async (phoneNumber: string, otp: string) => {
    const response = await fetch(`${API_URL}/api/auth/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phoneNumber, otp }),
    });
    return response.json();
  },

  // Get Profile
  getProfile: async (token: string) => {
    const response = await fetch(`${API_URL}/api/auth/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },
};