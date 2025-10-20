import React from 'react';
import { View, Text } from 'react-native';
import Icon from '../../../components/Icons';
import { styles } from '../styles';


const PasswordRequirements = ({ passwordStrength, isPasswordStrong }) => {
  const items = [
    { key: 'hasMinLength', label: 'At least 8 characters' },
    { key: 'hasUpperCase', label: 'One uppercase letter (A-Z)' },
    { key: 'hasLowerCase', label: 'One lowercase letter (a-z)' },
    { key: 'hasNumber', label: 'One number (0-9)' },
    { key: 'hasSpecialChar', label: 'One special character (!@#$%)' },
  ];

  return (
    <View style={styles.requirementsContainer}>
      <Text style={styles.requirementsTitle}>Password must contain:</Text>
      {items.map(({ key, label }) => (
        <View key={key} style={styles.requirementItem}>
          <Icon
            iconFamily="MaterialIcons"
            name={passwordStrength[key] ? 'check-circle' : 'radio-button-unchecked'}
            size={16}
            color={passwordStrength[key] ? '#27ae60' : '#95a5a6'}
          />
          <Text style={[styles.requirementText, passwordStrength[key] && styles.requirementMet]}>
            {label}
          </Text>
        </View>
      ))}
      <View style={styles.strengthMeter}>
        <Text style={styles.strengthText}>
          Strength: {isPasswordStrong() ? 'Strong' : 'Weak'}
        </Text>
        <View style={styles.strengthBar}>
          <View
            style={[
              styles.strengthFill,
              {
                width: `${(Object.values(passwordStrength).filter(Boolean).length / 5) * 100}%`,
                backgroundColor: isPasswordStrong() ? '#27ae60' : '#e74c3c',
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

export default PasswordRequirements;
