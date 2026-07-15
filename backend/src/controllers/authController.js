import { User } from "../models/User.js";
import {
  generateOTP,
  sendOTPViaEmail,
  isOTPExpired,
} from "../utils/otp.js";
import { generateToken } from "../utils/jwt.js";

// Send OTP
export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // Normalize email: lowercase and trim
    const normalizedEmail = email.toLowerCase().trim();
    console.log("📧 Attempting to send OTP to:", normalizedEmail);

    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      user = new User({
        email: normalizedEmail,
        otp,
        otpExpiry,
      });
      console.log("✅ Created new user:", normalizedEmail);
    } else {
      user.otp = otp;
      user.otpExpiry = otpExpiry;
      console.log("✅ Updated existing user:", normalizedEmail);
    }

    await user.save();
    console.log("💾 User saved to database");

    // Send OTP via email
    const emailSent = await sendOTPViaEmail(normalizedEmail, otp);
    console.log("📬 Email sent:", emailSent);

    res.status(200).json({
      success: true,
      message: emailSent
        ? "OTP sent to your email."
        : "OTP generated. Check console for OTP.",
    });
  } catch (error) {
    console.error("❌ Send OTP Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send OTP",
      error: error.message,
    });
  }
};

// Verify OTP
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    console.log("🔍 Verifying OTP for:", email, "OTP:", otp);

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required.",
      });
    }

    // Normalize email: lowercase and trim
    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      console.log("❌ User not found:", normalizedEmail);
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    console.log("✅ User found. Checking OTP...");
    console.log("Stored OTP:", user.otp, "Provided OTP:", otp.toString());

    // Convert OTP to string for comparison (in case of type mismatch)
    if (user.otp !== otp.toString()) {
      console.log("❌ OTP mismatch");
      return res.status(400).json({
        success: false,
        message: "Invalid OTP.",
      });
    }

    if (isOTPExpired(user.otpExpiry)) {
      console.log("❌ OTP expired");
      return res.status(400).json({
        success: false,
        message: "OTP expired. Please request a new one.",
      });
    }

    console.log("✅ OTP verified successfully");

    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();
    console.log("💾 User marked as verified");

    const token = generateToken(user.email);

    res.status(200).json({
      success: true,
      message: "OTP Verified Successfully.",
      token,
      user: {
        email: user.email,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("❌ Verify OTP Error:", error);
    res.status(500).json({
      success: false,
      message: "Verification failed.",
      error: error.message,
    });
  }
};

// Profile
export const getUserProfile = async (req, res) => {
  try {
    const { email } = req.body;

    // Normalize email: lowercase and trim
    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch profile.",
    });
  }
};