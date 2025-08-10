// This file contains functions for sending and verifying OTPs via email

/**
 * Sends an OTP to the provided email address
 * @param {string} email - The email address to send the OTP to
 * @returns {Promise<{success: boolean, otp?: string, error?: string}>} - Result object with success status and OTP or error
 */
export const sendEmailOTP = async (email) => {
  try {
    // In a real implementation, this would send an actual email with the OTP
    // For now, we'll just generate a random 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    console.log(`[DEV] OTP for ${email}: ${otp}`);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      otp: otp
    };
  } catch (error) {
    console.error('Error sending OTP:', error);
    return {
      success: false,
      error: error.message || 'Failed to send OTP'
    };
  }
};

/**
 * Verifies that the provided OTP matches the generated OTP
 * @param {string} email - The email address the OTP was sent to
 * @param {string} userOtp - The OTP provided by the user
 * @param {string} generatedOtp - The OTP that was generated and sent
 * @returns {Promise<{success: boolean, error?: string}>} - Result object with success status or error
 */
export const verifyEmailOTP = async (email, userOtp, generatedOtp) => {
  try {
    // In a real implementation, this would verify the OTP against a stored value
    // For now, we'll just compare the user's OTP with the generated OTP
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (userOtp === generatedOtp) {
      return {
        success: true
      };
    } else {
      return {
        success: false,
        error: 'Invalid OTP'
      };
    }
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return {
      success: false,
      error: error.message || 'Failed to verify OTP'
    };
  }
};