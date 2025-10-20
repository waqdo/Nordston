import React from 'react';
import {
  View,
  Animated,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import InputField from './InputField';
import PasswordRequirements from './PasswordRequirements';
import { styles } from '../styles';

const { width } = Dimensions.get('window');

const AuthForm = ({
  mode,
  animValue,
  email,
  password,
  confirm,
  setEmail,
  setPassword,
  setConfirm,
  checkPasswordStrength,
  passwordStrength,
  setForgotVisible,
}) => (
  <Animated.View
    style={[
      styles.formsWrapper,
      {
        transform: [
          {
            translateX: animValue.interpolate({
              inputRange: [0, 1],
              outputRange: [0, -width],
            }),
          },
        ],
      },
    ]}
  >
    {/* Login Form */}
    <View style={styles.form}>
      <InputField
        icon="email"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <InputField
        icon="lock"
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <View style={styles.forgotWrapper}>
        <TouchableOpacity onPress={() => setForgotVisible(true)}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>
    </View>

    {/* Signup Form */}
    <View style={styles.form}>
      <InputField
        icon="email"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <InputField
        icon="lock"
        placeholder="Password"
        value={password}
        onChangeText={text => {
          setPassword(text);
          checkPasswordStrength(text);
        }}
        secureTextEntry
      />
      <PasswordRequirements
        passwordStrength={passwordStrength}
        isPasswordStrong={() => Object.values(passwordStrength).every(Boolean)}
      />
      <InputField
        icon="lock-open"
        placeholder="Confirm Password"
        value={confirm}
        onChangeText={setConfirm}
        secureTextEntry
      />
    </View>
  </Animated.View>
);

export default AuthForm;
