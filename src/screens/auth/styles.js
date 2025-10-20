import { Dimensions, StyleSheet } from 'react-native';
import { fontSize } from './../../utils/Theme';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#6a11cb',
  },
  container: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
    justifyContent: 'center',
  },
  formsWrapper: {
    flexDirection: 'row', // 🔥 place login + signup side by side
    width: width * 2, // 🔥 double the width of the screen
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: fontSize(20),
  },
  card: {
    flex: 1,
    marginHorizontal: fontSize(24),
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderRadius: 18,
    padding: fontSize(20),
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    maxHeight: '80%', // Limit maximum height
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: fontSize(20),
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#e3e8f0',
  },
  tab: {
    flex: 1,
    paddingVertical: fontSize(12),
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#2575fc',
  },
  tabText: {
    color: '#2575fc',
    fontWeight: 'bold',
    fontSize: fontSize(16),
  },
  activeTabText: {
    color: '#fff',
  },
  formsScrollView: {
    flex: 1,
    //maxHeight: 300, // Limit form height to allow button visibility
  },
  formsContent: {
    backgroundColor: 'green',
  },
  form: {
    width, // 🔥 each form takes full screen width
    paddingVertical: fontSize(10), // start at top, not centered
  },
  forgotWrapper: {
    width: '75%',
    alignItems: 'flex-end',
    marginTop: fontSize(4),
    marginBottom: fontSize(12),
  },

  bottomSection: {
    marginTop: 'auto', // Push to bottom of card
    paddingTop: fontSize(10),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f6fa',
    borderRadius: 8,
    paddingHorizontal: fontSize(12),
    marginBottom: fontSize(16),
    borderWidth: 1,
    borderColor: '#e3e8f0',
  },
  input: {
    flex: 1,
    height: fontSize(44),
    fontSize: fontSize(16),
    color: '#222',
    marginLeft: fontSize(10),
  },
  requirementsContainer: {
    marginBottom: fontSize(16),
    padding: fontSize(12),
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e3e8f0',
  },
  requirementsTitle: {
    fontSize: fontSize(12),
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: fontSize(8),
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: fontSize(4),
  },
  requirementText: {
    fontSize: fontSize(11),
    color: '#7f8c8d',
    marginLeft: fontSize(6),
  },
  requirementMet: {
    color: '#27ae60',
    fontWeight: '500',
  },
  strengthMeter: {
    marginTop: fontSize(8),
    paddingTop: fontSize(8),
    borderTopWidth: 1,
    borderTopColor: '#e3e8f0',
  },
  strengthText: {
    fontSize: fontSize(12),
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: fontSize(4),
  },
  strengthBar: {
    height: fontSize(4),
    backgroundColor: '#ecf0f1',
    borderRadius: 2,
    overflow: 'hidden',
  },
  strengthFill: {
    height: '100%',
    borderRadius: 2,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: fontSize(-8),
    marginBottom: fontSize(10),
  },
  forgotText: {
    color: '#2575fc',
    fontSize: fontSize(14),
  },
  error: {
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: fontSize(8),
    fontSize: fontSize(14),
  },
  button: {
    backgroundColor: '#6a11cb',
    borderRadius: 8,
    paddingVertical: fontSize(14),
    alignItems: 'center',
    shadowColor: '#2575fc',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  buttonDisabled: {
    backgroundColor: '#bdc3c7',
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: fontSize(17),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: fontSize(20),
    alignItems: 'center',
  },
  modalTitle: {
    fontWeight: 'bold',
    fontSize: fontSize(18),
    marginBottom: fontSize(12),
    color: '#2575fc',
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: fontSize(10),
    width: '100%',
  },
  modalButton: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: fontSize(12),
    alignItems: 'center',
    marginHorizontal: fontSize(5),
  },
  sendButton: {
    backgroundColor: '#6a11cb',
  },
  cancelButton: {
    backgroundColor: '#aaa',
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  forgotMsg: {
    color: '#e67e22',
    marginTop: fontSize(6),
    textAlign: 'center',
  },
});
