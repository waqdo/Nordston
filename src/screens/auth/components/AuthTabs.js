import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { styles } from '../styles';


const AuthTabs = ({ mode, handleSwitch }) => (
  <View style={styles.tabs}>
    <TouchableOpacity
      style={[styles.tab, mode === 'login' && styles.activeTab]}
      onPress={() => handleSwitch('login')}
    >
      <Text style={[styles.tabText, mode === 'login' && styles.activeTabText]}>Login</Text>
    </TouchableOpacity>
    <TouchableOpacity
      style={[styles.tab, mode === 'signup' && styles.activeTab]}
      onPress={() => handleSwitch('signup')}
    >
      <Text style={[styles.tabText, mode === 'signup' && styles.activeTabText]}>Sign Up</Text>
    </TouchableOpacity>
  </View>
);

export default AuthTabs;
