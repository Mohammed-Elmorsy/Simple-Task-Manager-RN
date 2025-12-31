import React from 'react';
import { Image, StyleSheet } from 'react-native';

export const Logo: React.FC = () => {
  return (
    <Image
      source={require('../assets/icon.png')}
      style={styles.logo}
    />
  );
};

const styles = StyleSheet.create({
  logo: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
});
