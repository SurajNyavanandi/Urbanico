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

const { width, height } = Dimensions.get('window');

const RFValue = (fontSize: number) => {
  const standardScreenHeight = 812;
  const standardScreenWidth = 375;
  const heightPercent = (fontSize * height) / standardScreenHeight;
  const widthPercent = (fontSize * width) / standardScreenWidth;
  return Math.min(heightPercent, widthPercent);
};

export default function OTPScreen() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(15);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useLocalSearchParams();
  const phoneNumber = params.phone as string;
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
      try {
        const response = await api.verifyOTP(phoneNumber, otpCode);
        
        if (response.success) {
          // Store token and user data
          await AsyncStorage.setItem('token', response.token);
          await AsyncStorage.setItem('user', JSON.stringify(response.user));
          
          alert('OTP Verified Successfully!');
          router.push('/home');
        } else {
          alert(response.message || 'Invalid OTP');
          setOtp(['', '', '', '', '', '']);
          inputRefs.current[0]?.focus();
        }
      } catch (error) {
        alert('Network error. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      alert('Please enter all 6 digits');
    }
  };

  const handleResend = async () => {
    setOtp(['', '', '', '', '', '']);
    setTimer(15);
    setResendDisabled(true);
    inputRefs.current[0]?.focus();
    
    try {
      await api.sendOTP(phoneNumber);
    } catch (error) {
      console.error('Resend failed:', error);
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

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>📱</Text>
        </View>

        <Text style={styles.title}>Enter verification code</Text>
        <Text style={styles.subtitle}>A 6-digit verification code has been sent on {phoneNumber}</Text>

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
              placeholder=""
              editable={!loading}
            />
          ))}
        </View>

        <View style={styles.timerContainer}>
          <Text style={styles.timerIcon}>⏱️</Text>
          <Text style={styles.timerText}>{formatTimer()}</Text>
        </View>

        <View style={styles.resendContainer}>
          <Text style={styles.resendLabel}>Didn't receive code? </Text>
          <TouchableOpacity onPress={handleResend} disabled={resendDisabled || loading}>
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
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={[
            styles.verifyButton,
            otp.every((digit) => digit !== '') && styles.verifyButtonActive,
          ]}
          onPress={() => handleVerify()}
          disabled={!otp.every((digit) => digit !== '') || loading}
        >
          <Text style={styles.verifyButtonText}>
            {loading ? 'Verifying...' : 'Verify'}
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
    paddingLeft: width * 0.05,
    paddingBottom: height * 0.02,
  },
  backButton: {
    fontSize: RFValue(28),
    color: '#000000',
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: width * 0.06,
    paddingVertical: height * 0.04,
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
    marginBottom: height * 0.06,
    lineHeight: RFValue(20),
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: height * 0.06,
  },
  otpInput: {
    width: width * 0.12,
    height: width * 0.12,
    borderWidth: 2,
    borderColor: '#ecf0f1',
    borderRadius: width * 0.03,
    textAlign: 'center',
    fontSize: RFValue(20),
    fontWeight: '700',
    color: '#000000',
    backgroundColor: '#fafafa',
  },
  otpInputFilled: {
    borderColor: '#ecf0f1',
    backgroundColor: '#ffffff',
  },
  otpInputActive: {
    borderColor: '#2ecc71',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height * 0.05,
    paddingVertical: height * 0.02,
  },
  timerIcon: {
    fontSize: RFValue(18),
    marginRight: width * 0.02,
  },
  timerText: {
    fontSize: RFValue(14),
    fontWeight: '600',
    color: '#000000',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.06,
  },
  resendLabel: {
    fontSize: RFValue(13),
    color: '#7f8c8d',
  },
  resendButtonText: {
    fontSize: RFValue(13),
    fontWeight: '600',
    color: '#2ecc71',
  },
  resendButtonTextDisabled: {
    color: '#bdc3c7',
  },
  bottomSection: {
    paddingHorizontal: width * 0.06,
    paddingBottom: height * 0.05,
  },
  verifyButton: {
    paddingVertical: height * 0.022,
    borderRadius: 12,
    backgroundColor: '#ecf0f1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyButtonActive: {
    backgroundColor: '#2ecc71',
  },
  verifyButtonText: {
    fontSize: RFValue(16),
    fontWeight: '700',
    color: '#ffffff',
  },
});