import { StatusBar, StyleSheet } from "react-native";
import { fontSize } from './../../utils/Theme';


export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f6f8fc',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: fontSize(24),
    paddingTop: Platform.OS === 'ios' ? 20 : StatusBar.currentHeight + 20,
  },
  title: {
    fontSize: fontSize(28),
    fontWeight: 'bold',
    color: '#2575fc',
    marginBottom: fontSize(32),
    letterSpacing: 1,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 320,
    height: fontSize(52),
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e3e8f0',
    paddingHorizontal: fontSize(16),
    fontSize: fontSize(16),
    marginBottom: fontSize(16),
    color: '#222',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dropdownWrapper: {
    width: '100%',
    maxWidth: 320,
    marginBottom: fontSize(24),
    zIndex: 1000, // 👈 Important for dropdown visibility
  },
  dropdown: {
    backgroundColor: '#fff',
    borderColor: '#2575fc',
    borderWidth: 1.5,
    borderRadius: 12,
  },
  dropdownContainer: {
    backgroundColor: '#fff',
    borderColor: '#2575fc',
    borderWidth: 1.5,
  },
  text: {
    color: '#000',
    fontSize: fontSize(16),
  },
  arrowIcon: {
    tintColor: '#2575fc',
  },
  tickIcon: {
    tintColor: '#2575fc',
  },
  button: {
    backgroundColor: '#6a11cb',
    borderRadius: 12,
    paddingVertical: fontSize(16),
    paddingHorizontal: fontSize(40),
    alignItems: 'center',
    marginTop: fontSize(10),
    marginBottom: fontSize(20),
    shadowColor: '#2575fc',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    width: '100%',
    maxWidth: 320,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: fontSize(18),
    letterSpacing: 1,
  },
  resultContainer: {
    backgroundColor: '#27ae60',
    paddingHorizontal: fontSize(20),
    paddingVertical: fontSize(12),
    borderRadius: 8,
    marginTop: fontSize(16),
  },
  resultText: {
    fontSize: fontSize(20),
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  errorContainer: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: fontSize(20),
    paddingVertical: fontSize(12),
    borderRadius: 8,
    marginTop: fontSize(16),
  },
  errorText: {
    fontSize: fontSize(16),
    color: '#fff',
    fontWeight: '500',
    textAlign: 'center',
  },
});