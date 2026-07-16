import React, { useState, useEffect, useRef, useContext } from 'react';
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
import { api } from '../services/api';
import { AuthContext } from '../context/AuthContext';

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
  const [timer, setTimer] = useState(60);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();
  const params = useLocalSearchParams();
  const email = (params.email as string)?.toLowerCase().trim() || '';
  const inputRefs = useRef<(TextInput | null)[]>([]);
  
  const authContext = useContext(AuthContext);
  if (!authContext) throw new Error('AuthContext not provided');
  const { login } = authContext;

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
        console.log('🔄 Verifying OTP...');
        const response = await api.verifyOTP(email, otpCode);
        
        if (response.success) {
          console.log('✅ OTP verified successfully');
          
          try {
            await login(response.token, response.user);
            console.log('✅ Data saved');
            
            await new Promise(resolve => setTimeout(resolve, 1000));
            router.push('/home');
          } catch (storageError) {
            console.error('❌ Storage error:', storageError);
            setLoading(false);
            alert('Failed to save data. Please try again.');
          }
        } else {
          setLoading(false);
          alert(response.message || 'Invalid OTP');
          setOtp(['', '', '', '', '', '']);
          inputRefs.current[0]?.focus();
        }
      } catch (error) {
        setLoading(false);
        alert('Network error. Please try again.');
        console.error('❌ Verify error:', error);
      }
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
      <Text style={styles.title}>Verify your email</Text>

      {/* OTP Inputs - 6 boxes */}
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
            placeholder="0"
            placeholderTextColor="#d0d0d0"
            editable={!loading}
          />
        ))}
      </View>

      {/* Verify Button */}
      <TouchableOpacity
        style={[
          styles.button,
          (!otp.every((d) => d !== '') || loading) && styles.buttonDisabled,
        ]}
        onPress={() => handleVerify()}
        disabled={!otp.every((d) => d !== '') || loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Verifying...' : 'Verify'}
        </Text>
      </TouchableOpacity>

      {/* Resend Button */}
      <TouchableOpacity onPress={handleResend} disabled={resendDisabled || loading}>
        <Text style={[
          styles.resendText,
          (resendDisabled || loading) && styles.resendTextDisabled,
        ]}>
          Resend Code
        </Text>
      </TouchableOpacity>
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
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: width * 0.02,
    marginBottom: height * 0.04,
    flexWrap: 'wrap',
  },
  otpInput: {
    width: RFValue(45),
    height: RFValue(45),
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: RFValue(8),
    textAlign: 'center',
    fontSize: RFValue(18),
    fontWeight: '700',
    color: '#000000',
    backgroundColor: '#fafafa',
  },
  otpInputFilled: {
    borderColor: '#7c3aed',
    backgroundColor: '#f3e8ff',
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
  resendText: {
    fontSize: RFValue(13),
    color: '#7c3aed',
    fontWeight: '600',
    textAlign: 'center',
  },
  resendTextDisabled: {
    color: '#999999',
  },
});