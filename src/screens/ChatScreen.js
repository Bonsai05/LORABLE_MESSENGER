import React, { useState, useLayoutEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { useStore } from '../store/useStore';
import { useShallow } from 'zustand/react/shallow';
import MessageBubble from '../components/MessageBubble';
import { Colors } from '../theme/color';

export default function ChatScreen({ route, navigation }) {
  const { nodeId, name } = route.params;
  const [inputText, setInputText] = useState('');

  // useShallow + fallback [] ensures stability and prevents infinite loops
  const messages = useStore(useShallow((state) => 
    (state.messages || []).filter(m => m.nodeId === nodeId)
  ));
  
  const addMessage = useStore((state) => state.addMessage);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: name || 'Secure Link',
    });
  }, [navigation, name]);

  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const newMessage = {
      id: Date.now().toString(),
      nodeId: nodeId,
      text: inputText,
      sender: 'me',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    addMessage(newMessage);
    setInputText('');
    
    // Future step: BLE transmission logic goes here
    console.log(`Transmitting to ${nodeId}: ${inputText}`);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble msg={item} isMe={item.sender === 'me'} />}
        contentContainerStyle={styles.messageList}
        // Automatically scroll to the end when new messages arrive
        onContentSizeChange={() => this?.flatList?.scrollToEnd({ animated: true })}
      />

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type encrypted message..."
          placeholderTextColor={Colors.textMuted}
          multiline
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendText}>SEND</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  messageList: { padding: 20, paddingBottom: 10 },
  inputArea: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    alignItems: 'center'
  },
  input: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    color: '#fff',
    marginRight: 10,
    maxHeight: 100
  },
  sendBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20
  },
  sendText: { color: '#fff', fontWeight: 'bold', fontSize: 12 }
});