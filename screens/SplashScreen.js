import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import AppIcon from '../components/AppIcon';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <AppIcon />
      <Image
        source={require('../assets/splash.png')}
        style={styles.illustration}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    width: '100%',
    height: 300,
    marginTop: 40,
  },
});