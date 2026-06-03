import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import MessageBubble from '../MessageBubble/MessageBubble';
import { COLORS, SPACING } from '../../theme/colors';
import { Message } from '../../data/messages';

type Props = { messages: Message[]; accent?: string };

// Scrollable list of bubbly messages for a directory
export default function MessageList({ messages, accent }: Props) {
  if (!messages || messages.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyEmoji}>🫧</Text>
        <Text style={styles.emptyText}>No messages here yet!</Text>
      </View>
    );
  }
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MessageBubble message={item} accent={accent} />}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: SPACING.lg },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyEmoji: { fontSize: 40, marginBottom: SPACING.sm },
  emptyText: { color: COLORS.textMuted, fontSize: 16, fontWeight: '600' },
});
