import React from 'react';
import { View, Image, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { styles } from '../styles';

const ImageUploader = ({ selectedImage, uploading, onGalleryPress, onCameraPress }) => (
  <View style={styles.topSection}>
    <Image
      source={selectedImage ? { uri: selectedImage } : require('../../../assets/aniverse.png')}
      style={styles.image}
    />

    <TouchableOpacity onPress={onGalleryPress} style={styles.button} disabled={uploading}>
      <Text style={styles.buttonText}>{uploading ? 'Uploading...' : 'Choose from Gallery'}</Text>
    </TouchableOpacity>

    <TouchableOpacity
      onPress={onCameraPress}
      style={[styles.button, { backgroundColor: '#6a11cb', marginTop: 14 }]}
      disabled={uploading}
    >
      <Text style={styles.buttonText}>{uploading ? 'Uploading...' : 'Take a Photo'}</Text>
    </TouchableOpacity>

    <Text style={{ marginTop: 20, fontWeight: 'bold', fontSize: 18, marginBottom: 20 }}>
      Uploaded Images
    </Text>

    {uploading && <ActivityIndicator size="large" color="#2575fc" style={{ marginTop: 16 }} />}
  </View>
);

export default ImageUploader;
