import React from 'react';
import { FlatList, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import FastImage from 'react-native-fast-image';
import { fontSize } from '../../../utils/Theme';
import { styles } from '../styles';


const GalleryGrid = ({ images, replacingId, uploading, onReplace }) => (
  <FlatList
    data={images}
    keyExtractor={(item) => item.id}
    style={{ width: '100%', marginTop: fontSize(20) }}
    contentContainerStyle={{ alignItems: 'center', paddingBottom: 10 }}
    numColumns={2}
    renderItem={({ item }) => (
      <TouchableOpacity
        onPress={() => onReplace(item.id, item.url)}
        disabled={replacingId === item.id || uploading}
        style={{ opacity: replacingId === item.id ? 0.5 : 1 }}
      >
        <FastImage source={{ uri: item.url }} style={styles.galleryImage} resizeMode="cover" />
        {replacingId === item.id && (
          <ActivityIndicator
            size="small"
            color="#2575fc"
            style={{ position: 'absolute', top: 50, left: 50 }}
          />
        )}
      </TouchableOpacity>
    )}
    ListEmptyComponent={<Text style={{ color: '#aaa', marginTop: 20 }}>No images uploaded yet.</Text>}
    showsVerticalScrollIndicator={false}
  />
);

export default GalleryGrid;
