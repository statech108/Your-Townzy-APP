import dotenv from 'dotenv';
dotenv.config();

const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;

// Function to send OTP via Twilio
export const sendOTP = async (phoneNumber) => {
  try {
    // In a real implementation, you would make an API call to your backend
    // which would then use Twilio's API to send an OTP
    // For this example, we'll simulate the OTP sending process
    
    // Generate a random 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    console.log(`[TWILIO SIMULATION] Sending OTP ${otp} to ${phoneNumber}`);
    
    // In a real implementation, you would store this OTP securely
    // For this example, we'll just return it
    return { success: true, otp };
  } catch (error) {
    console.error('Error sending OTP:', error);
    return { success: false, error: error.message };
  }
};

// Function to verify OTP
export const verifyOTP = async (phoneNumber, otp, expectedOTP) => {
  try {
    // In a real implementation, you would verify the OTP against what was sent
    // For this example, we'll just compare it with the expected OTP
    const isValid = otp === expectedOTP;
    
    console.log(`[TWILIO SIMULATION] Verifying OTP for ${phoneNumber}: ${isValid ? 'Valid' : 'Invalid'}`);
    
    return { success: isValid };
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return { success: false, error: error.message };
  }
};