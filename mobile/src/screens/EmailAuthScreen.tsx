import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { api } from '../services/api';

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

export default function EmailAuthScreen() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const normalizedEmail = email.toLowerCase().trim();
      const response = await api.sendOTP(normalizedEmail);
      
      if (response.success) {
        router.push({
          pathname: '/otp',
          params: { email: normalizedEmail },
        });
      } else {
        alert(response.message || 'Failed to send OTP');
      }
    } catch (error) {
      alert('Network error. Please try again.');
      console.error('Send OTP error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView 
      style={styles.container} 
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>U</Text>
      </View>

      <Text style={styles.brandName}>urbanico</Text>

      {/* Title */}
      <Text style={styles.title}>Welcome to urbanico</Text>

      {/* Email Input */}
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        placeholderTextColor="#999999"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      {/* Register Button */}
      <TouchableOpacity
        style={[
          styles.button,
          (!email || loading) && styles.buttonDisabled,
        ]}
        onPress={handleRegister}
        disabled={!email || loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Registering...' : 'Register'}
        </Text>
      </TouchableOpacity>

      {/* Secondary Text */}
      <Text style={styles.secondaryText}>
        Already have an account?{' '}
        <Text style={styles.link}>Log in</Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: width * 0.08,
    paddingVertical: height * 0.05,
  },
  logoContainer: {
    width: RFValue(60),
    height: RFValue(60),
    backgroundColor: '#7c3aed',
    borderRadius: RFValue(12),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height * 0.02,
  },
  logoText: {
    fontSize: RFValue(32),
    fontWeight: '700',
    color: '#ffffff',
  },
  brandName: {
    fontSize: RFValue(16),
    fontWeight: '600',
    color: '#000000',
    marginBottom: height * 0.06,
  },
  title: {
    fontSize: RFValue(24),
    fontWeight: '700',
    color: '#000000',
    marginBottom: height * 0.05,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: RFValue(48),
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: RFValue(8),
    paddingHorizontal: width * 0.04,
    fontSize: RFValue(14),
    color: '#000000',
    marginBottom: height * 0.03,
    backgroundColor: '#fafafa',
  },
  button: {
    width: '100%',
    height: RFValue(50),
    backgroundColor: '#7c3aed',
    borderRadius: RFValue(8),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height * 0.03,
  },
  buttonDisabled: {
    backgroundColor: '#d8c9f0',
  },
  buttonText: {
    fontSize: RFValue(16),
    fontWeight: '700',
    color: '#ffffff',
  },
  secondaryText: {
    fontSize: RFValue(13),
    color: '#666666',
    textAlign: 'center',
  },
  link: {
    color: '#7c3aed',
    fontWeight: '600',
  },
});