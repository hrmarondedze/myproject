import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function OTPPage({ navigation, route }) {
  const [otp, setOtp] = useState('4');
  const phoneNumber = route?.params?.phoneNumber || '(263) 749934123';

  const handleContinue = () => {
    // Handle OTP verification logic here
    console.log('OTP entered:', otp);
  };

  const handleResendCode = () => {
    // Handle resend code logic here
    console.log('Resending code...');
  };

  const handleNumberPress = (number) => {
    if (otp.length < 6) {
      setOtp(otp + number);
    }
  };

  const handleBackspace = () => {
    setOtp(otp.slice(0, -1));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Text style={styles.title}>OTP Authentication</Text>
        <Text style={styles.subtitle}>
          An authentication code has been sent to {phoneNumber}
        </Text>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          <View style={styles.otpInputContainer}>
            <TextInput
              style={styles.otpInput}
              value={otp}
              onChangeText={setOtp}
              keyboardType="numeric"
              maxLength={6}
              textAlign="center"
              editable={false}
            />
          </View>
        </View>

        {/* Resend Code */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Haven't receive code? </Text>
          <TouchableOpacity onPress={handleResendCode}>
            <Text style={styles.resendLink}>Resend code.</Text>
          </TouchableOpacity>
        </View>

        {/* Continue Button */}
        <TouchableOpacity 
          style={[styles.continueButton, otp.length === 0 && styles.continueButtonDisabled]}
          onPress={handleContinue}
          disabled={otp.length === 0}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>

      {/* Custom Keypad */}
      <View style={styles.keypad}>
        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('1')}>
            <Text style={styles.keypadNumber}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('2')}>
            <Text style={styles.keypadNumber}>2</Text>
            <Text style={styles.keypadLetters}>ABC</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('3')}>
            <Text style={styles.keypadNumber}>3</Text>
            <Text style={styles.keypadLetters}>DEF</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('4')}>
            <Text style={styles.keypadNumber}>4</Text>
            <Text style={styles.keypadLetters}>GHI</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('5')}>
            <Text style={styles.keypadNumber}>5</Text>
            <Text style={styles.keypadLetters}>JKL</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('6')}>
            <Text style={styles.keypadNumber}>6</Text>
            <Text style={styles.keypadLetters}>MNO</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('7')}>
            <Text style={styles.keypadNumber}>7</Text>
            <Text style={styles.keypadLetters}>PQRS</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('8')}>
            <Text style={styles.keypadNumber}>8</Text>
            <Text style={styles.keypadLetters}>TUV</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('9')}>
            <Text style={styles.keypadNumber}>9</Text>
            <Text style={styles.keypadLetters}>WXYZ</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.keypadButton}>
            <Text style={styles.keypadSymbols}>+ * #</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.keypadButton} onPress={() => handleNumberPress('0')}>
            <Text style={styles.keypadNumber}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.keypadButton} onPress={handleBackspace}>
            <Ionicons name="backspace-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
    marginBottom: 40,
  },
  otpContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  otpInputContainer: {
    width: 60,
    height: 60,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  otpInput: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    width: '100%',
    height: '100%',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 40,
  },
  resendText: {
    fontSize: 14,
    color: '#666',
  },
  resendLink: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  continueButton: {
    backgroundColor: '#CCC',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  continueButtonDisabled: {
    backgroundColor: '#CCC',
  },
  continueButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  keypad: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  keypadButton: {
    width: 80,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  keypadNumber: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  keypadLetters: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  keypadSymbols: {
    fontSize: 16,
    color: '#666',
  },
});
