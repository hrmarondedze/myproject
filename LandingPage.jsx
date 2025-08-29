import React from 'react';
import { View, Image, StyleSheet, Dimensions, StatusBar, TouchableWithoutFeedback } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function LandingPage() {
  const navigation = useNavigation();

  return (
    <TouchableWithoutFeedback onPress={() => navigation.navigate('SignUp')}>
      <View style={styles.container}>
        <StatusBar hidden />
        <Image
          source={require('./assets/logo.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 276,
    height: 227,
    position: 'absolute',
    top: 269,
    left: 58,
  },
});