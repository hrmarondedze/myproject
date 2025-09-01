import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import LandingPage from './LandingPage';
import SignInPage from './SignInPage';
import OTPPage from './OTPPage';
import SignUpPage from './SignUpPage';
import VerificationPage from './VerificationPage';
import ProofOfResidence from './ProofOfResidence';
import ValidateID from './ValidateID';
import ValidatePassport from './ValidatePassport';
import ValidateLicense from './ValidateLicense';
import CameraIDVerification from './CameraIDVerification';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';


const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="LandingPage"
        screenOptions={{ 
          headerShown: false,
          gestureEnabled: true
        }}
      >
        <Stack.Screen
          name="LandingPage" 
          component={LandingPage} 
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen name="SignUp" component={SignUpPage} />
        <Stack.Screen name="SignIn" component={SignInPage} /> 
        <Stack.Screen name="Verification" component={VerificationPage} />
        <Stack.Screen name="ProofOfResidence" component={ProofOfResidence} />
        <Stack.Screen name="ValidateID" component={ValidateID} />
        <Stack.Screen name="ValidatePassport" component={ValidatePassport} />
        <Stack.Screen name="ValidateLicense" component={ValidateLicense} />
        <Stack.Screen name="OTP" component={OTPPage} />
        <Stack.Screen name="CameraIDVerification" component={CameraIDVerification} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
