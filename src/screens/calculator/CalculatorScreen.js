import {
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator, 
  KeyboardAvoidingView, 
  ScrollView,
  StatusBar,
  Platform 
} from 'react-native';
import React, { useState } from 'react';
import DropDownPicker from 'react-native-dropdown-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';

const API_URL = 'https://nordstone-2bf0ca1e4e3d.herokuapp.com/api/calculate'; 

const CalculatorScreen = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operator, setOperator] = useState(null);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([
    { label: 'Addition (+)', value: 'add' },
    { label: 'Subtraction (-)', value: 'subtract' },
    { label: 'Multiplication (×)', value: 'multiply' },
    { label: 'Division (÷)', value: 'divide' },
  ]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCalculate = async () => {
    setError('');
    setResult(null);

    if (num1 === '' || num2 === '' || !operator) {
      setError('Please enter both numbers and select operator.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          num1: Number(num1),
          num2: Number(num2),
          operator: operator, // ✅ Keep operator values as-is for API
        }),
      });
      const data = await response.json();
      if (response.ok && data.result !== undefined) {
        setResult(data.result);
        setNum1('');
        setNum2('');
        setOperator(null);
      } else {
        setError(data.error || 'Calculation failed.');
      }
    } catch (e) {
      setError('Network error.');
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor="#f6f8fc" 
        translucent={false}
      />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Simple Calculator</Text>
          
          <TextInput
            style={styles.input}
            placeholder="First number"
            placeholderTextColor="#322c2cff"
            keyboardType="numeric"
            value={num1}
            onChangeText={setNum1}
          />
          <TextInput
            style={styles.input}
            placeholder="Second number"
            placeholderTextColor="#322c2cff"
            keyboardType="numeric"
            value={num2}
            onChangeText={setNum2}
          />

          {/* Operator Dropdown */}
          <View style={styles.dropdownWrapper}>
            <DropDownPicker
              open={open}
              value={operator}
              items={items}
              setOpen={setOpen}
              setValue={setOperator}
              setItems={setItems}
              placeholder="Select Operation"
              style={styles.dropdown}
              dropDownContainerStyle={styles.dropdownContainer}
              textStyle={styles.text}
              listItemLabelStyle={styles.text}
              arrowIconStyle={styles.arrowIcon}
              tickIconStyle={styles.tickIcon}
            />
          </View>
          
          <TouchableOpacity 
            style={[styles.button, loading && styles.buttonDisabled]} 
            onPress={handleCalculate} 
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.buttonText}>Calculate</Text>
            )}
          </TouchableOpacity>
          
          {result !== null && (
            <View style={styles.resultContainer}>
              <Text style={styles.resultText}>Result: {result}</Text>
            </View>
          )}
          
          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CalculatorScreen;


