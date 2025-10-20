import React from 'react';
import { View, TextInput } from 'react-native';
import Icon from '../../../components/Icons';
import { styles } from '../styles';


const InputField = ({ icon, ...props }) => (
  <View style={styles.inputContainer}>
    <Icon iconFamily='MaterialIcons' name={icon} size={20} color="#2575fc" style={{ marginRight: 8 }} />
    <TextInput style={styles.input} placeholderTextColor="#aaa" {...props} />
  </View>
);

export default InputField;
