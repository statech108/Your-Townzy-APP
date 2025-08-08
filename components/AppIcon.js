import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AppIcon() {
  return (
    <View style={styles.iconContainer}>
      <View style={styles.icon}>
        <Text style={styles.iconText}>🏠</Text>
      </View>
      <Text style={styles.appName}>Townzy</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
  },
  icon: {
    width: 80,
    height: 80,
    backgroundColor: '#556B2F',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 40,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 16,
    color: '#333',
  },
});