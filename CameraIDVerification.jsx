// CameraIDVerification.jsx
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

export default function CameraIDVerification({ route, navigation }) {
  const { photo } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Text style={styles.title}>Photo ID Card</Text>
      <Text style={styles.subtitle}>Please point the camera at the ID card</Text>
      <View style={styles.imageBox}>
        <Image source={{ uri: photo }} style={styles.photo} />
      </View>
      <TouchableOpacity style={styles.tryAgainButton} onPress={() => navigation.goBack()}>
        <Text style={styles.tryAgainText}>Try Again</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.continueButton} onPress={() => {/* Submit logic here */}}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#000', marginTop: 32 },
  subtitle: { color: '#666', fontSize: 16, marginTop: 8, marginBottom: 24 },
  imageBox: { alignItems: 'center', marginBottom: 32 },
  photo: { width: 260, height: 160, borderRadius: 12 },
  tryAgainButton: {
    borderWidth: 1, borderColor: '#007AFF', borderRadius: 12, paddingVertical: 16,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  tryAgainText: { color: '#007AFF', fontSize: 16, fontWeight: 'bold' },
  continueButton: {
    backgroundColor: '#007AFF', borderRadius: 12, paddingVertical: 16,
    alignItems: 'center', justifyContent: 'center',
  },
  continueText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});