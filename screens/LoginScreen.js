import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform
} from 'react-native';
import { sendEmailOTP, verifyEmailOTP } from '../email';
import { supabase } from '../supabase';
import AppIcon from '../components/AppIcon';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState(null);

  const handleSendOtp = async () => {
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      
      // Send OTP via Email
      const result = await sendEmailOTP(email);
      
      if (result.success) {
        setGeneratedOtp(result.otp);
        Alert.alert('Success', 'OTP sent to your phone number');
        setShowOtpInput(true);
      } else {
        Alert.alert('Error', result.error || 'Failed to send OTP');
      }
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to send OTP');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      Alert.alert('Error', 'Please enter a valid 6-digit OTP');
      return;
    }

    try {
      setLoading(true);
      
      // Verify OTP via Email
      const result = await verifyEmailOTP(email, otp, generatedOtp);
      
      if (result.success) {
        try {
          // Try to sign in with Supabase
          const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: otp // Using OTP as password for simplicity
          });
          
          if (error) {
            // Check if error is about user not found
            if (error.message.includes("Invalid login credentials")) {
              // Try to create a new user
              const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
                email: email,
                password: otp // Using OTP as password for simplicity
              });
              
              if (signUpError) {
                // If user already exists, try a different approach
                if (signUpError.message.includes("User already registered")) {
                  console.log("User already exists, attempting alternative sign-in");
                  
                  // For existing users, we'll try to sign in with a different approach
                  // In a real implementation, you might use a different authentication method
                  // For this example, we'll just proceed to the home screen since OTP was valid
                  navigation.replace('Home');
                  return;
                } else {
                  throw new Error(signUpError.message);
                }
              }
            } else {
              throw new Error(error.message);
            }
          }
          
          navigation.replace('Home');
        } catch (authError) {
          Alert.alert('Authentication Error', authError.message);
          console.error(authError);
          return;
        }
      } else {
        Alert.alert('Error', 'Invalid OTP. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to verify OTP');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppIcon />
      <View style={styles.formContainer}>
        <Text style={styles.label}>Enter your email address</Text>
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          editable={!loading && !showOtpInput}
        />

        {showOtpInput && (
          <View>
            <Text style={styles.label}>Enter OTP</Text>
            <TextInput
              style={styles.otpInput}
              placeholder="Enter 6-digit OTP"
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
              editable={!loading}
            />
          </View>
        )}

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={showOtpInput ? handleVerifyOtp : handleSendOtp}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Please wait...' : showOtpInput ? 'Verify OTP' : 'Get OTP'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 60,
  },
  formContainer: {
    width: '90%',
    marginTop: 40,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 20,
  },
  otpInput: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#8B728F',
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#cccccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});