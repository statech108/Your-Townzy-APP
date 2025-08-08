import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import AppIcon from '../components/AppIcon';
import { supabase } from '../supabase';

export default function HomeScreen({ navigation }) {
  const handleSignOut = async () => {
    try {
      // Sign out from Supabase
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        throw error;
      }
      
      navigation.replace('Login');
    } catch (error) {
      console.error('Error signing out:', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <AppIcon />
      
      <View style={styles.contentContainer}>
        <Text style={styles.welcomeText}>Welcome to Townzy!</Text>
        <Text style={styles.subText}>You have successfully logged in.</Text>
        
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            Your account is now active. You can explore the app and connect with your community.
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.signOutButton}
          onPress={handleSignOut}
        >
          <Text style={styles.signOutButtonText}>Sign Out</Text>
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
  contentContainer: {
    width: '90%',
    alignItems: 'center',
    marginTop: 40,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  infoContainer: {
    backgroundColor: '#f5f5f5',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    marginBottom: 30,
  },
  infoText: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },
  signOutButton: {
    backgroundColor: '#8B728F',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  signOutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});