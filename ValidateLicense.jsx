// ValidateID.jsx (repeat for ValidatePassport.jsx and ValidateLicense.jsx, just change the title)
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

export default function ValidateID({ navigation }) {
  const [photo, setPhoto] = useState(null);

  const handleTakePhoto = async () => {
    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.cancelled) setPhoto(result.uri);
  };

  const handleUploadPhoto = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.cancelled) setPhoto(result.uri);
  };

  const handleSubmit = () => {
    navigation.navigate('CameraIDVerification', { photo });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#555" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Photo ID Card</Text>
      </View>
      <Text style={styles.subtitle}>Please point the camera at the ID card</Text>
      <View style={styles.cameraBox}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.preview} />
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton} onPress={handleTakePhoto}>
          <Ionicons name="camera" size={32} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleUploadPhoto}>
          <Ionicons name="cloud-upload" size={32} color="#fff" />
        </TouchableOpacity>
      </View>
      {photo && (
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Review Photo</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#555' },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginLeft: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginLeft: 16 },
  subtitle: { color: '#fff', fontSize: 16, marginLeft: 16, marginTop: 8 },
  cameraBox: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  placeholder: { width: 260, height: 320, backgroundColor: '#F9F3F3', borderRadius: 16 },
  preview: { width: 260, height: 320, borderRadius: 16 },
  actions: { flexDirection: 'row', justifyContent: 'center', marginBottom: 24 },
  actionButton: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: '#007AFF',
    justifyContent: 'center', alignItems: 'center', marginHorizontal: 16,
  },
  submitButton: {
    backgroundColor: '#007AFF', borderRadius: 12, paddingVertical: 16,
    alignItems: 'center', justifyContent: 'center', marginHorizontal: 40, marginBottom: 32,
  },
  submitText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
});