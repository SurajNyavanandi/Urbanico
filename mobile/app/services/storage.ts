import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage service that works on Expo Go and native
export const StorageService = {
  setItem: async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error(`Storage error setting ${key}:`, error);
      throw error;
    }
  },

  getItem: async (key: string) => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value;
    } catch (error) {
      console.error(`Storage error getting ${key}:`, error);
      throw error;
    }
  },

  removeItem: async (key: string) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Storage error removing ${key}:`, error);
      throw error;
    }
  },

  clear: async () => {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Storage error clearing:', error);
      throw error;
    }
  },
};