import { Text, View, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, StatusBar } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import firestore from '@react-native-firebase/firestore'
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';

const TextScreen = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const flatListRef = useRef();

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('texts')
      .orderBy('createdAt', 'asc')
      .onSnapshot(snapshot => {
        const data = snapshot?.docs.map(doc => ({
          id: doc.id,
          text: doc.data().text,
          createdAt: doc.data().createdAt?.toDate?.() || new Date(),
        }));
        setMessages(data);
        setTimeout(() => {
          flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      });
    return () => unsubscribe();
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;
    setSending(true);
    try {
      await firestore().collection('texts').add({
        text: input.trim(),
        createdAt: firestore.FieldValue.serverTimestamp(),
      });
      setInput('');
    } catch (e) {
      console.log('Failed to send: ' + (e?.message || e))
      alert('Failed to send: ' + (e?.message || e));
    }
    setSending(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
          <StatusBar
            barStyle="dark-content" 
            backgroundColor="#f6f8fc" 
            translucent={false}
          />
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#f6f8fc' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Realtime Text Board</Text>
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.messageBubble}>
              <Text style={styles.messageText}>{item.text}</Text>
              <Text style={styles.timeText}>
                {item.createdAt instanceof Date
                  ? item.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  : ''}
              </Text>
            </View>
          )}
          contentContainerStyle={{ paddingVertical: 16, paddingHorizontal: 12 }}
          showsVerticalScrollIndicator={false}
        />
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Type your message..."
            placeholderTextColor="#aaa"
            value={input}
            onChangeText={setInput}
            editable={!sending}
            onSubmitEditing={handleSend}
            returnKeyType="send"
          />
          <TouchableOpacity
            style={[styles.sendButton, { opacity: input.trim() && !sending ? 1 : 0.5 }]}
            onPress={handleSend}
            disabled={!input.trim() || sending}
          >
            <Text style={styles.sendButtonText}>{sending ? '...' : 'Send'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default TextScreen

