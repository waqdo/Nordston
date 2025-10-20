import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import auth from '@react-native-firebase/auth';
import { SafeAreaView } from 'react-native-safe-area-context';

import { navigate } from '../../navigation/NavigationUtil';
import AuthTabs from './components/AuthTabs';
import AuthForm from './components/AuthForm';
import ForgotPasswordModal from './components/ForgotPasswordModal';
import { styles } from './styles';

const AuthScreen = () => {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotVisible, setForgotVisible] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMsg, setForgotMsg] = useState('');
  const [passwordStrength, setPasswordStrength] = useState({
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false,
  });

  const animValue = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef();

  const checkPasswordStrength = pwd => {
    setPasswordStrength({
      hasMinLength: pwd.length >= 8,
      hasUpperCase: /[A-Z]/.test(pwd),
      hasLowerCase: /[a-z]/.test(pwd),
      hasNumber: /[0-9]/.test(pwd),
      hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd),
    });
  };

  const isPasswordStrong = () => Object.values(passwordStrength).every(Boolean);

  const animateMode = toSignup => {
    Animated.timing(animValue, {
      toValue: toSignup ? 1 : 0,
      duration: 500,
      easing: Easing.out(Easing.exp),
      useNativeDriver: false,
    }).start();
  };

  const handleSwitch = newMode => {
    scrollViewRef.current?.scrollTo({ x: 0, y: 0, animated: false });
    setError('');
    setMode(newMode);
    setEmail('');
    setPassword('');
    setConfirm('');
    setPasswordStrength({
      hasMinLength: false,
      hasUpperCase: false,
      hasLowerCase: false,
      hasNumber: false,
      hasSpecialChar: false,
    });
    animateMode(newMode === 'signup');
  };

  const validate = () => {
    if (!email.match(/^[^@]+@[^@]+\.[^@]+$/)) return 'Invalid email';
    if (mode === 'signup') {
      if (password.length < 8) return 'Password must be at least 8 characters';
      if (!/[A-Z]/.test(password)) return 'Must contain uppercase letter';
      if (!/[a-z]/.test(password)) return 'Must contain lowercase letter';
      if (!/[0-9]/.test(password)) return 'Must contain a number';
      if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password))
        return 'Must contain a special character';
      if (password !== confirm) return 'Passwords do not match';
    }
    return '';
  };

  const handleAuth = async () => {
    const err = validate();
    if (err) return setError(err);

    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await auth().signInWithEmailAndPassword(email, password);
        navigate('MainNavigator');
      } else {
        await auth().createUserWithEmailAndPassword(email, password);
        setMode('login');
        animateMode(false);
        Alert.alert('Success', 'Account created! Please log in.');
      }
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  const handleForgot = async () => {
    setForgotMsg('');
    if (!forgotEmail.match(/^[^@]+@[^@]+\.[^@]+$/)) {
      setForgotMsg('Enter a valid email');
      return;
    }
    try {
      await auth().sendPasswordResetEmail(forgotEmail);
      setForgotMsg('Password reset email sent!');
      setForgotVisible(false);
    } catch (e) {
      setForgotMsg(e.message);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#6a11cb"
        translucent={false}
      />
      <LinearGradient colors={['#6a11cb', '#2575fc']} style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoid}
        >
          <View style={styles.card}>
            <AuthTabs mode={mode} handleSwitch={handleSwitch} />
            <ScrollView
              ref={scrollViewRef}
              style={{ flex: 1, overflow: 'hidden' }}
            >
              <AuthForm
                mode={mode}
                animValue={animValue}
                email={email}
                password={password}
                confirm={confirm}
                setEmail={setEmail}
                setPassword={setPassword}
                setConfirm={setConfirm}
                checkPasswordStrength={checkPasswordStrength}
                passwordStrength={passwordStrength}
                setForgotVisible={setForgotVisible}
              />
            </ScrollView>
            <View style={styles.bottomSection}>
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <TouchableOpacity
                style={[
                  styles.button,
                  !isPasswordStrong() &&
                    mode === 'signup' &&
                    styles.buttonDisabled,
                ]}
                onPress={handleAuth}
                disabled={loading || (mode === 'signup' && !isPasswordStrong())}
              >
                <Text style={styles.buttonText}>
                  {loading
                    ? 'Please wait...'
                    : mode === 'login'
                    ? 'Login'
                    : 'Sign Up'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>

        <ForgotPasswordModal
          visible={forgotVisible}
          forgotEmail={forgotEmail}
          setForgotEmail={setForgotEmail}
          forgotMsg={forgotMsg}
          handleForgot={handleForgot}
          close={() => setForgotVisible(false)}
        />
      </LinearGradient>
    </SafeAreaView>
  );
};

export default AuthScreen;
