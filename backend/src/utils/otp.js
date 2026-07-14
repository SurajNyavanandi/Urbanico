import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// Generate OTP
export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send OTP - DISABLED FOR TESTING
export const sendOTPViaSMS = async (phoneNumber, otp) => {
  try {
    // Just log OTP to console
    console.log(`📱 OTP for ${phoneNumber}: ${otp}`);
    return false; // Return false to indicate SMS not sent
  } catch (error) {
    console.error(error);
    return false;
  }
};

// OTP Expiry Check
export const isOTPExpired = (otpExpiry) => {
  if (!otpExpiry) return true;
  return new Date() > new Date(otpExpiry);
};