import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../services/api';
import Loader from '../components/Loader';
import Button from '../components/Button';

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

// Enhanced utility function with better error handling
const safeAsyncStorageSet = async (key: string, value: string, retries = 5) => {
  for (let i = 0; i < retries; i++) {
    try {
      await AsyncStorage.setItem(key, value);
      // Verify the write was successful
      const verifyValue = await AsyncStorage.getItem(key);
      if (verifyValue === value) {
        console.log(`✅ ${key} stored and verified successfully`);
        return true;
      } else {
        throw new Error('Verification failed');
      }
    } catch (error) {
      console.log(`⚠️ Attempt ${i + 1}/${retries} failed for ${key}:`, error);
      if (i < retries - 1) {
        // Exponential backoff: 300ms, 600ms, 900ms, 1200ms, 1500ms
        await new Promise(resolve => setTimeout(resolve, 300 * (i + 1)));
      }
    }
  }
  console.log(`❌ Failed to store ${key} after ${retries} attempts`);
  return false;
};

export default function OTPScreen() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [verifyingMessage, setVerifyingMessage] = useState('');
  const router = useRouter();
  const params = useLocalSearchParams();
  const email = (params.email as string)?.toLowerCase().trim() || '';
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (timer === 0) {
      setResendDisabled(false);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleOtpChange = (index: number, value: string) => {
    if (/^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value.slice(-1);
      setOtp(newOtp);

      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }

      if (newOtp.every((digit) => digit !== '')) {
        handleVerify(newOtp.join(''));
      }
    }
  };

  const handleBackspace = (index: number) => {
    if (otp[index] === '' && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (code?: string) => {
    const otpCode = code || otp.join('');
    if (otpCode.length === 6) {
      setLoading(true);
      setVerifyingMessage('Verifying OTP...');
      
      try {
        console.log('🔄 Starting OTP verification...');
        const response = await api.verifyOTP(email, otpCode);
        
        if (response.success) {
          console.log('✅ OTP verified successfully');
          setVerifyingMessage('Saving your data...');

          try {
            // Store both token and user data with verification
            console.log('💾 Storing token...');
            const tokenStored = await safeAsyncStorageSet('token', response.token, 5);
            
            console.log('💾 Storing user data...');
            const userStored = await safeAsyncStorageSet('user', JSON.stringify(response.user), 5);
            
            if (tokenStored && userStored) {
              console.log('✅ All data stored and verified successfully');
              setVerifyingMessage('Redirecting to dashboard...');
              
              // CRITICAL: Wait 2 seconds to ensure data is fully persisted
              // This prevents the race condition where HomeScreen checks
              // AsyncStorage before the data is fully written
              await new Promise(resolve => setTimeout(resolve, 2000));
              
              console.log('🚀 Navigating to home screen...');
              router.push('/home');
            } else {
              console.log('⚠️ Storage partially failed');
              setVerifyingMessage('Preparing your dashboard...');
              // Wait a bit longer and navigate anyway
              await new Promise(resolve => setTimeout(resolve, 2000));
              router.push('/home');
            }
          } catch (storageError) {
            console.error('❌ Storage error:', storageError);
            // Still try to navigate
            setVerifyingMessage('Preparing your dashboard...');
            await new Promise(resolve => setTimeout(resolve, 2000));
            router.push('/home');
          }
        } else {
          setLoading(false);
          setVerifyingMessage('');
          alert(response.message || 'Invalid OTP');
          setOtp(['', '', '', '', '', '']);
          inputRefs.current[0]?.focus();
        }
      } catch (error) {
        setLoading(false);
        setVerifyingMessage('');
        alert('Network error. Please try again.');
        console.error('❌ Verify error:', error);
      }
    } else {
      alert('Please enter all 6 digits');
    }
  };

  const handleResend = async () => {
    setOtp(['', '', '', '', '', '']);
    setTimer(60);
    setResendDisabled(true);
    inputRefs.current[0]?.focus();
    
    try {
      const response = await api.sendOTP(email);
      if (response.success) {
        alert('OTP resent to your email!');
      } else {
        alert(response.message || 'Failed to resend OTP');
      }
    } catch (error) {
      console.error('Resend failed:', error);
      alert('Failed to resend OTP');
    }
  };

  const handleBack = () => {
    router.back();
  };

  const formatTimer = () => {
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const maskEmail = (emailStr: string) => {
    const [name, domain] = emailStr.split('@');
    const maskedName = name.charAt(0) + '***' + name.charAt(name.length - 1);
    return `${maskedName}@${domain}`;
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <Loader 
          visible={true}
          message={verifyingMessage || 'Verifying OTP...'}
          size="large"
          type="inline"
          color="#2ecc71"
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Background Gradient */}
      <View style={styles.backgroundGradient} />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButtonContainer}>
          <Text style={styles.backButton}>←</Text>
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

        {/* Title */}
        <Text style={styles.title}>Verify your email</Text>
        <Text style={styles.subtitle}>
          We sent a verification code to{'\n'}
          <Text style={styles.emailHighlight}>{maskEmail(email)}</Text>
        </Text>

        {/* OTP Input Container */}
        <View style={styles.otpSection}>
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputRefs.current[index] = ref;
                }}
                style={[
                  styles.otpInput,
                  digit && styles.otpInputFilled,
                  otp[index] !== '' && styles.otpInputActive,
                ]}
                maxLength={1}
                keyboardType="number-pad"
                value={digit}
                onChangeText={(value) => handleOtpChange(index, value)}
                onKeyPress={({ nativeEvent }) => {
                  if (nativeEvent.key === 'Backspace') {
                    handleBackspace(index);
                  }
                }}
                selectionColor="#2ecc71"
                placeholder="•"
                placeholderTextColor="#e0e0e0"
                editable={!loading}
              />
            ))}
          </View>
        </View>

        {/* Timer */}
        <View style={styles.timerContainer}>
          <View style={styles.timerBadge}>
            <Text style={styles.timerIcon}>⏱️</Text>
            <Text style={styles.timerText}>{formatTimer()}</Text>
          </View>
          <Text style={styles.timerLabel}>Code expires in</Text>
        </View>

        {/* Resend Section */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendLabel}>Didn't receive code?</Text>
          <TouchableOpacity 
            onPress={handleResend} 
            disabled={resendDisabled || loading}
            style={styles.resendButtonTouch}
          >
            <Text
              style={[
                styles.resendButtonText,
                (resendDisabled || loading) && styles.resendButtonTextDisabled,
              ]}
            >
              Resend
            </Text>
          </TouchableOpacity>
        </View>

        {/* Help Text */}
        <Text style={styles.helpText}>
          Check your spam folder if you don't see it
        </Text>
      </View>

      <View style={styles.bottomSection}>
        <Button
          onPress={() => handleVerify()}
          title="Verify"
          disabled={!otp.every((digit) => digit !== '')}
          loading={loading}
          variant="primary"
          size="large"
        />

        <TouchableOpacity onPress={handleBack} style={styles.changeEmailButton}>
          <Text style={styles.changeEmailText}>Change email</Text>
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
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: width * 0.5,
    height: height * 0.3,
    backgroundColor: '#2ecc71',
    borderBottomLeftRadius: 100,
    opacity: 0.1,
  },
  header: {
    paddingTop: height * 0.02,
    paddingLeft: width * 0.05,
    paddingBottom: height * 0.02,
  },
  backButtonContainer: {
    width: RFValue(44),
    height: RFValue(44),
    borderRadius: RFValue(12),
    backgroundColor: '#f5f6fa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    fontSize: RFValue(20),
    color: '#2c3e50',
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: width * 0.06,
    paddingVertical: height * 0.02,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.03,
  },
  logoBox: {
    width: RFValue(40),
    height: RFValue(40),
    backgroundColor: '#2ecc71',
    borderRadius: RFValue(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: width * 0.03,
  },
  logoIcon: {
    fontSize: RFValue(22),
  },
  logoText: {
    fontSize: RFValue(18),
    fontWeight: '700',
    color: '#000000',
    letterSpacing: 0.3,
  },
  title: {
    fontSize: RFValue(28),
    fontWeight: '700',
    color: '#000000',
    marginBottom: height * 0.01,
  },
  subtitle: {
    fontSize: RFValue(14),
    color: '#7f8c8d',
    marginBottom: height * 0.06,
    lineHeight: RFValue(20),
  },
  emailHighlight: {
    color: '#2ecc71',
    fontWeight: '600',
  },
  otpSection: {
    marginBottom: height * 0.05,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: width * 0.02,
  },
  otpInput: {
    flex: 1,
    height: width * 0.14,
    borderWidth: 2,
    borderColor: '#ecf0f1',
    borderRadius: RFValue(12),
    textAlign: 'center',
    fontSize: RFValue(24),
    fontWeight: '700',
    color: '#000000',
    backgroundColor: '#fafafa',
  },
  otpInputFilled: {
    borderColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  otpInputActive: {
    borderColor: '#2ecc71',
    backgroundColor: '#f0fdf4',
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: height * 0.05,
    paddingVertical: height * 0.02,
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f6fa',
    paddingHorizontal: width * 0.04,
    paddingVertical: height * 0.012,
    borderRadius: RFValue(20),
    marginBottom: height * 0.01,
  },
  timerIcon: {
    fontSize: RFValue(16),
    marginRight: width * 0.02,
  },
  timerText: {
    fontSize: RFValue(14),
    fontWeight: '700',
    color: '#2c3e50',
  },
  timerLabel: {
    fontSize: RFValue(12),
    color: '#95a5a6',
    fontWeight: '500',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.03,
    flexWrap: 'wrap',
  },
  resendLabel: {
    fontSize: RFValue(13),
    color: '#7f8c8d',
    marginRight: width * 0.02,
  },
  resendButtonTouch: {
    paddingVertical: height * 0.005,
  },
  resendButtonText: {
    fontSize: RFValue(13),
    fontWeight: '700',
    color: '#2ecc71',
    borderBottomWidth: 1,
    borderBottomColor: '#2ecc71',
    paddingBottom: 2,
  },
  resendButtonTextDisabled: {
    color: '#bdc3c7',
    borderBottomColor: '#bdc3c7',
  },
  helpText: {
    fontSize: RFValue(11),
    color: '#95a5a6',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  bottomSection: {
    paddingHorizontal: width * 0.06,
    paddingBottom: height * 0.05,
  },
  changeEmailButton: {
    paddingVertical: height * 0.015,
    alignItems: 'center',
  },
  changeEmailText: {
    fontSize: RFValue(13),
    color: '#2ecc71',
    fontWeight: '600',
    borderBottomWidth: 1,
    borderBottomColor: '#2ecc71',
    paddingBottom: 2,
  },
});