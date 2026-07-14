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

export default function PhoneAuthScreen() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode] = useState('+91');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleContinue = async () => {
    if (phoneNumber.length === 10) {
      setLoading(true);
      try {
        const fullNumber = `${countryCode}${phoneNumber}`;
        const response = await api.sendOTP(fullNumber);
        
        if (response.success) {
          router.push({
            pathname: '/otp',
            params: { phone: fullNumber },
          });
        } else {
          alert(response.message || 'Failed to send OTP');
        }
      } catch (error) {
        alert('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      alert('Please enter a valid 10-digit phone number');
    }
  };

  const handleSkip = () => {
    router.push('/home');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skipButton}>Skip</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>☎️</Text>
        </View>

        <Text style={styles.title}>Enter your phone number</Text>
        <Text style={styles.subtitle}>We'll send you a text with a verification code.</Text>
        <Text style={styles.subtitle}>Standard tariff may apply.</Text>

        <View style={styles.phoneInputContainer}>
          <View style={styles.countryCodeButton}>
            <Text style={styles.countryCodeText}>{countryCode}</Text>
            <Text style={styles.dropdownIcon}>▼</Text>
          </View>
          <TextInput
            style={styles.phoneInput}
            placeholder="Enter phone number"
            placeholderTextColor="#bdc3c7"
            keyboardType="phone-pad"
            maxLength={10}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
        </View>

 {phoneNumber && (
  <Text style={styles.displayNumber}>
    {countryCode}{phoneNumber}
  </Text>
)}
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.tcText}>
          By continuing, you agree to our{' '}
          <Text style={styles.tcLink}>T&C and Privacy policy</Text>
        </Text>

        <TouchableOpacity
          style={[
            styles.continueButton,
            phoneNumber.length === 10 && styles.continueButtonActive,
          ]}
          onPress={handleContinue}
          disabled={phoneNumber.length !== 10 || loading}
        >
          <Text style={styles.continueButtonText}>
            {loading ? 'Sending...' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    paddingTop: height * 0.02,
    paddingRight: width * 0.05,
    paddingBottom: height * 0.02,
    alignItems: 'flex-end',
  },
  skipButton: {
    fontSize: RFValue(16),
    fontWeight: '600',
    color: '#2ecc71',
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.01,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#2ecc71',
  },
  content: {
    flex: 1,
    paddingHorizontal: width * 0.06,
    paddingVertical: height * 0.05,
    justifyContent: 'flex-start',
  },
  iconContainer: {
    marginBottom: height * 0.04,
  },
  icon: {
    fontSize: RFValue(50),
  },
  title: {
    fontSize: RFValue(28),
    fontWeight: '700',
    color: '#000000',
    marginBottom: height * 0.02,
  },
  subtitle: {
    fontSize: RFValue(14),
    color: '#7f8c8d',
    marginBottom: height * 0.008,
    lineHeight: RFValue(20),
  },
  phoneInputContainer: {
    flexDirection: 'row',
    marginTop: height * 0.06,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
    alignItems: 'center',
  },
  countryCodeButton: {
    flexDirection: 'row',
    paddingVertical: height * 0.02,
    paddingHorizontal: width * 0.03,
    borderRightWidth: 1,
    borderRightColor: '#ecf0f1',
    alignItems: 'center',
    marginRight: width * 0.02,
  },
  countryCodeText: {
    fontSize: RFValue(16),
    fontWeight: '600',
    color: '#000000',
    marginRight: width * 0.02,
  },
  dropdownIcon: {
    fontSize: RFValue(10),
    color: '#7f8c8d',
  },
  phoneInput: {
    flex: 1,
    paddingVertical: height * 0.02,
    paddingHorizontal: width * 0.03,
    fontSize: RFValue(16),
    color: '#000000',
    fontWeight: '500',
  },
  displayNumber: {
    marginTop: height * 0.03,
    fontSize: RFValue(12),
    color: '#95a5a6',
    fontWeight: '500',
  },
  bottomSection: {
    paddingHorizontal: width * 0.06,
    paddingBottom: height * 0.05,
    paddingTop: height * 0.02,
  },
  tcText: {
    fontSize: RFValue(12),
    color: '#7f8c8d',
    marginBottom: height * 0.03,
    lineHeight: RFValue(18),
    textAlign: 'center',
  },
  tcLink: {
    color: '#2ecc71',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  continueButton: {
    paddingVertical: height * 0.022,
    borderRadius: 12,
    backgroundColor: '#ecf0f1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonActive: {
    backgroundColor: '#2ecc71',
  },
  continueButtonText: {
    fontSize: RFValue(16),
    fontWeight: '700',
    color: '#ffffff',
  },
});