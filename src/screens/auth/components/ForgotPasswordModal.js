import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import InputField from './InputField';
import { styles } from '../styles';


const ForgotPasswordModal = ({ visible, forgotEmail, setForgotEmail, forgotMsg, handleForgot, close }) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={close}>
    <View style={styles.modalOverlay}>
      <View style={styles.modalContent}>
        <Text style={styles.modalTitle}>Reset Password</Text>
        <InputField
          icon="email"
          placeholder="Enter your email"
          value={forgotEmail}
          onChangeText={setForgotEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {forgotMsg ? <Text style={styles.forgotMsg}>{forgotMsg}</Text> : null}
        <View style={styles.modalButtons}>
          <TouchableOpacity style={[styles.modalButton, styles.sendButton]} onPress={handleForgot}>
            <Text style={styles.modalButtonText}>Send</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={close}>
            <Text style={styles.modalButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);

export default ForgotPasswordModal;
