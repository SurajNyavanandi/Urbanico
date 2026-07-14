import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

export default function HomeScreen() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = await AsyncStorage.getItem('token');
    const userData = await AsyncStorage.getItem('user');
    
    if (!token) {
      router.replace('/');
    } else if (userData) {
      setUser(JSON.parse(userData));
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.greeting}>Welcome to Urbanico! 🏗️</Text>
        {user && (
          <Text style={styles.phoneText}>📱 {user.phoneNumber}</Text>
        )}
        <Text style={styles.subtitle}>Authentication successful</Text>

        <View style={styles.featureContainer}>
          <Text style={styles.featureTitle}>Coming Soon:</Text>
          <Text style={styles.feature}>✓ Browse Projects</Text>
          <Text style={styles.feature}>✓ Connect with Professionals</Text>
          <Text style={styles.feature}>✓ Real-time Updates</Text>
          <Text style={styles.feature}>✓ Project Management</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: width * 0.06,
    paddingVertical: height * 0.05,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  greeting: {
    fontSize: RFValue(28),
    fontWeight: '700',
    color: '#000000',
    marginBottom: height * 0.02,
  },
  phoneText: {
    fontSize: RFValue(16),
    color: '#2ecc71',
    fontWeight: '600',
    marginBottom: height * 0.01,
  },
  subtitle: {
    fontSize: RFValue(16),
    color: '#7f8c8d',
    marginBottom: height * 0.06,
  },
  featureContainer: {
    backgroundColor: '#f5f6fa',
    borderRadius: 12,
    padding: width * 0.04,
    marginTop: height * 0.04,
  },
  featureTitle: {
    fontSize: RFValue(14),
    fontWeight: '700',
    color: '#000000',
    marginBottom: height * 0.02,
  },
  feature: {
    fontSize: RFValue(13),
    color: '#2ecc71',
    fontWeight: '500',
    marginBottom: height * 0.01,
    lineHeight: RFValue(20),
  },
  logoutButton: {
    paddingVertical: height * 0.022,
    borderRadius: 12,
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutButtonText: {
    fontSize: RFValue(16),
    fontWeight: '700',
    color: '#ffffff',
  },
});