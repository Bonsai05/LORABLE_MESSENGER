import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/color';

export default function MessageBubble({ msg, isMe }) {
  // Defensive check: Ensure msg exists and has text to prevent 'ReadOnlyText' crashes
  if (!msg || !msg.text) return null;

  return (
    <View style={[styles.wrapper, isMe ? styles.myWrapper : styles.theirWrapper]}>
      <View style={[styles.bubble, isMe ? styles.myBubble : styles.theirBubble]}>
        <Text style={styles.text}>{msg.text}</Text>
        <Text style={styles.time}>{msg.timestamp}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', marginBottom: 15, width: '100%' },
  myWrapper: { justifyContent: 'flex-end' },
  theirWrapper: { justifyContent: 'flex-start' },
  bubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 18,
  },
  myBubble: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  theirBubble: {
    backgroundColor: Colors.card,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border
  },
  text: { color: '#fff', fontSize: 15, lineHeight: 20 },
  time: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 10,
    marginTop: 4,
    textAlign: 'right'
  }
});