import React, { useState, useEffect } from 'react';
import {
  View,
  StatusBar,
  Platform,
  PermissionsAndroid,
  Alert,
  ActionSheetIOS,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import storage from '@react-native-firebase/storage';
import firestore from '@react-native-firebase/firestore';
import Toast from 'react-native-toast-message';
import ImageUploader from './components/ImageUploader';
import GalleryGrid from './components/GalleryGrid';
import { styles } from './styles';


const PhotoScreen = () => {
  // --- State management ---
  const [selectedImage, setSelectedImage] = useState(null); // selected image preview
  const [uploading, setUploading] = useState(false);        // upload state
  const [loadingImages, setLoadingImages] = useState(false); // loading gallery
  const [images, setImages] = useState([]);                 // all uploaded images
  const [replacingId, setReplacingId] = useState(null);     // when replacing an existing image

  // 🔐 Request camera + storage permissions (Android only)
  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      const camera = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
      const storagePerm =
        Platform.Version >= 33
          ? await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES)
          : await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE);
      return (
        camera === PermissionsAndroid.RESULTS.GRANTED &&
        storagePerm === PermissionsAndroid.RESULTS.GRANTED
      );
    }
    return true; // iOS handled automatically
  };

  // 📸 Fetch all uploaded images from Firestore (ordered by creation date)
  const fetchImages = async () => {
    setLoadingImages(true);
    try {
      const snapshot = await firestore()
        .collection('images')
        .orderBy('createdAt', 'desc')
        .get();

      const urls = snapshot.docs.map((doc) => ({
        id: doc.id,
        url: doc.data().url,
      }));

      setImages(urls);
    } catch {
      setImages([]);
    }
    setLoadingImages(false);
  };

  // ☁️ Upload image to Firebase Storage + store URL in Firestore
  const handleUpload = async (imageUri) => {
    setUploading(true);
    try {
      const filename = `images/${Date.now()}_${Math.random().toString(36).substring(2, 8)}.jpg`;
      const reference = storage().ref(filename);

      // Upload image file
      await reference.putFile(imageUri);

      // Get public URL
      const url = await reference.getDownloadURL();

      // Save in Firestore
      await firestore().collection('images').add({
        url,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      fetchImages(); // refresh gallery
      Toast.show({
        type: 'success',
        text1: 'Upload Successful',
        text2: 'Your image has been uploaded 🚀',
      });
    } catch (e) {
      Toast.show({
        type: 'error',
        text1: 'Upload Failed',
        text2: e.message,
      });
    }
    setUploading(false);
  };

  // 🔄 Replace an existing image (delete old, upload new)
  const handleReplace = async (imageId, oldUrl, newImageUri) => {
    setReplacingId(imageId);
    try {
      // Delete old image from Firebase Storage
      try {
        const refFromUrl = storage().refFromURL(oldUrl);
        await refFromUrl.delete();
      } catch {}

      // Upload new image
      const filename = `images/${Date.now()}_${Math.random().toString(36).substring(2, 8)}.jpg`;
      const reference = storage().ref(filename);
      await reference.putFile(newImageUri);
      const url = await reference.getDownloadURL();

      // Update Firestore entry
      await firestore().collection('images').doc(imageId).update({
        url,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      fetchImages();
      Toast.show({
        type: 'success',
        text1: 'Image Replaced',
        text2: 'The image has been updated ✅',
      });
    } catch (e) {
      Toast.show({
        type: 'error',
        text1: 'Replace Failed',
        text2: e.message,
      });
    }
    setReplacingId(null);
  };

  // 🖼 Helper function to open camera/gallery (shared by upload + replace)
  const pickImage = async (fromCamera) => {
    const canProceed = await requestPermissions();
    if (!canProceed) {
      Alert.alert('Permissions not granted');
      return null;
    }

    const options = {
      mediaType: 'photo',
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
      quality: 0.8,
    };

    const picker = fromCamera ? launchCamera : launchImageLibrary;
    const response = await picker(options);

    if (response.didCancel) return null;
    if (response.errorCode || response.errorMessage) {
      Alert.alert('Error', response.errorMessage || 'Could not open camera/gallery');
      return null;
    }

    return response.assets?.[0]?.uri || null;
  };

  // 📤 Upload via Camera or Gallery
  const openCamera = async () => {
    const uri = await pickImage(true);
    if (uri) {
      setSelectedImage(uri);
      await handleUpload(uri);
    }
  };

  const openGallery = async () => {
    const uri = await pickImage(false);
    if (uri) {
      setSelectedImage(uri);
      await handleUpload(uri);
    }
  };

  // 🔁 Replace existing image (choose between Camera / Gallery)
  const handleReplaceImage = (imageId, oldUrl) => {
    const pickReplace = async (fromCamera) => {
      const uri = await pickImage(fromCamera);
      if (uri) await handleReplace(imageId, oldUrl, uri);
    };

    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Cancel', 'Replace with Camera', 'Replace with Gallery'],
          cancelButtonIndex: 0,
        },
        (buttonIndex) => {
          if (buttonIndex === 1) pickReplace(true);
          if (buttonIndex === 2) pickReplace(false);
        }
      );
    } else {
      Alert.alert('Replace Image', 'Choose source', [
        { text: 'Camera', onPress: () => pickReplace(true) },
        { text: 'Gallery', onPress: () => pickReplace(false) },
        { text: 'Cancel', style: 'cancel' },
      ]);
    }
  };

  // Fetch all images when component mounts
  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#f6f8fc" />
      <View style={styles.container}>
        {/* --- Image upload section --- */}
        <ImageUploader
          selectedImage={selectedImage}
          uploading={uploading}
          onGalleryPress={openGallery}
          onCameraPress={openCamera}
        />

        {/* --- Gallery grid --- */}
        <View style={styles.bottomSection}>
          {loadingImages ? (
            <ActivityIndicator size="large" color="#2575fc" />
          ) : (
            <GalleryGrid
              images={images}
              replacingId={replacingId}
              uploading={uploading}
              onReplace={handleReplaceImage}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PhotoScreen;
