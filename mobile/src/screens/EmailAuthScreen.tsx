import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  Image,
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

  const handleContinue = async () => {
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

  const handleSkip = () => {
    router.push('/home');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Background Gradient */}
      <View style={styles.backgroundGradient} />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skipButton}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>🏗️</Text>
          </View>
          <Text style={styles.logoText}>urbanico</Text>
        </View>

        {/* Tagline */}
        <Text style={styles.tagline}>Simplifying construction.</Text>
        <Text style={styles.taglineSecond}>Empowering professionals.</Text>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Form Section */}
        <Text style={styles.formTitle}>Enter your email</Text>
        <Text style={styles.formSubtitle}>
          Get instant access to materials, services, and professionals.
        </Text>

        {/* Email Input */}
        <View style={styles.emailInputContainer}>
          <TextInput
            style={styles.emailInput}
            placeholder="name@example.com"
            placeholderTextColor="#bdc3c7"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          {email !== '' && (
            <Text style={styles.inputCheck}>✓</Text>
          )}
        </View>

        {email !== '' && (
          <Text style={styles.displayEmail}>{email.toLowerCase().trim()}</Text>
        )}

        {/* Features Preview */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📦</Text>
            <Text style={styles.featureText}>Browse Materials</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>👷</Text>
            <Text style={styles.featureText}>Book Services</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🛒</Text>
            <Text style={styles.featureText}>Track Basket</Text>
          </View>
        </View>
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.tcText}>
          By continuing, you agree to our{' '}
          <Text style={styles.tcLink}>T&C and Privacy policy</Text>
        </Text>

        <TouchableOpacity
          style={[
            styles.continueButton,
            email !== '' && styles.continueButtonActive,
          ]}
          onPress={handleContinue}
          disabled={email === '' || loading}
        >
          <Text style={styles.continueButtonText}>
            {loading ? 'Sending OTP...' : 'Continue'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.locationText}>Hyderabad | India</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: width * 0.5,
    height: height * 0.4,
    backgroundColor: '#2ecc71',
    borderBottomLeftRadius: 100,
    opacity: 0.1,
  },
  header: {
    paddingTop: height * 0.02,
    paddingRight: width * 0.05,
    paddingBottom: height * 0.02,
    alignItems: 'flex-end',
  },
  skipButton: {
    fontSize: RFValue(14),
    fontWeight: '600',
    color: '#2ecc71',
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.01,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2ecc71',
  },
  content: {
    paddingHorizontal: width * 0.06,
    paddingVertical: height * 0.02,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.03,
    marginTop: height * 0.02,
  },
  logoBox: {
    width: RFValue(48),
    height: RFValue(48),
    backgroundColor: '#2ecc71',
    borderRadius: RFValue(12),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: width * 0.03,
  },
  logoIcon: {
    fontSize: RFValue(28),
  },
  logoText: {
    fontSize: RFValue(24),
    fontWeight: '700',
    color: '#000000',
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: RFValue(16),
    color: '#7f8c8d',
    marginBottom: height * 0.005,
    fontWeight: '500',
  },
  taglineSecond: {
    fontSize: RFValue(16),
    color: '#2ecc71',
    marginBottom: height * 0.03,
    fontWeight: '600',
  },
  divider: {
    width: width * 0.12,
    height: 3,
    backgroundColor: '#2ecc71',
    borderRadius: 2,
    marginBottom: height * 0.04,
  },
  formTitle: {
    fontSize: RFValue(26),
    fontWeight: '700',
    color: '#000000',
    marginBottom: height * 0.01,
  },
  formSubtitle: {
    fontSize: RFValue(14),
    color: '#7f8c8d',
    marginBottom: height * 0.04,
    lineHeight: RFValue(20),
  },
  emailInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#ecf0f1',
    paddingBottom: height * 0.015,
    marginBottom: height * 0.02,
  },
  emailInput: {
    flex: 1,
    paddingVertical: height * 0.018,
    fontSize: RFValue(16),
    color: '#000000',
    fontWeight: '500',
  },
  inputCheck: {
    fontSize: RFValue(18),
    color: '#2ecc71',
    fontWeight: '700',
  },
  displayEmail: {
    fontSize: RFValue(12),
    color: '#95a5a6',
    fontWeight: '500',
    marginBottom: height * 0.04,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f5f6fa',
    borderRadius: RFValue(12),
    padding: width * 0.04,
    marginBottom: height * 0.04,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    fontSize: RFValue(24),
    marginBottom: height * 0.01,
  },
  featureText: {
    fontSize: RFValue(11),
    color: '#2c3e50',
    fontWeight: '600',
    textAlign: 'center',
  },
  bottomSection: {
    paddingHorizontal: width * 0.06,
    paddingBottom: height * 0.05,
    paddingTop: height * 0.02,
  },
  tcText: {
    fontSize: RFValue(11),
    color: '#7f8c8d',
    marginBottom: height * 0.025,
    lineHeight: RFValue(16),
    textAlign: 'center',
  },
  tcLink: {
    color: '#2ecc71',
    fontWeight: '600',
  },
  continueButton: {
    paddingVertical: height * 0.022,
    borderRadius: RFValue(12),
    backgroundColor: '#ecf0f1',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height * 0.02,
  },
  continueButtonActive: {
    backgroundColor: '#2ecc71',
  },
  continueButtonText: {
    fontSize: RFValue(16),
    fontWeight: '700',
    color: '#ffffff',
  },
  locationText: {
    fontSize: RFValue(12),
    color: '#95a5a6',
    fontWeight: '500',
    textAlign: 'center',
  },
});