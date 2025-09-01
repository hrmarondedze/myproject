import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const countries = {
  Zimbabwean: require('./assets/flags/zw.png'),
  // Add more countries and their flag images here
};

const verificationOptions = [
  { key: 'id', label: 'National Identity Card', nextPage: 'ValidateID' },
  { key: 'passport', label: 'Passport', nextPage: 'ValidatePassport' },
  { key: 'license', label: 'Driver License', nextPage: 'ValidateLicense' },
];

export default function ProofOfResidence({ navigation }) {
  const [nationality, setNationality] = useState('Zimbabwean');
  const [selectedOption, setSelectedOption] = useState('id');

  const handleContinue = () => {
    const selected = verificationOptions.find(opt => opt.key === selectedOption);
    if (selected) {
      navigation.navigate(selected.nextPage, { nationality });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.content}>
        <Text style={styles.title}>Proof of Residency</Text>
        <Text style={styles.label}>Nationality</Text>
        <View style={styles.nationalityBox}>
          <Text style={styles.nationalityText}>{nationality}</Text>
          <Image
            source={countries[nationality]}
            style={styles.flag}
            resizeMode="contain"
          />
        </View>
        <Text style={[styles.label, { marginTop: 24 }]}>Verification method</Text>
        {verificationOptions.map(option => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionBox,
              selectedOption === option.key && styles.optionBoxSelected,
            ]}
            onPress={() => setSelectedOption(option.key)}
          >
            <View style={styles.radioCircle}>
              {selectedOption === option.key && <View style={styles.radioDot} />}
            </View>
            <Text style={styles.optionText}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
        >
          <Ionicons name="arrow-forward" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { paddingHorizontal: 24, marginTop: 40 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#000', marginBottom: 24 },
  label: { fontSize: 15, fontWeight: 'bold', color: '#000', marginBottom: 8 },
  nationalityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    justifyContent: 'space-between',
  },
  nationalityText: { fontSize: 16, color: '#000' },
  flag: { width: 32, height: 22, marginLeft: 12 },
  optionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F8FF',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  optionBoxSelected: {
    backgroundColor: '#EAF2FF',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: '#fff',
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#007AFF',
  },
  optionText: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    right: 30,
  },
  continueButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
});