import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Header from '@/src/components/Header/Header';
import MessageList from '@/src/components/MessageList/MessageList';
import { MESSAGES, DIRECTORIES } from '@/src/data/messages';
import { COLORS, CARD_THEMES } from '@/src/theme/colors';

// Detail screen: shows stored messages for the selected directory,
// themed with that category's playful colour + emoji.
export default function MessagesScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const directory = DIRECTORIES.find((d) => d.id === id);
  const messages = (id && MESSAGES[id]) || [];
  const title = directory ? directory.title : 'Messages';
  const theme = (id && CARD_THEMES[id]) || undefined;
  const accent = directory?.color || COLORS.primary;

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Header
        title={title}
        subtitle={`${messages.length} cheerful messages`}
        onBack={() => router.back()}
        emoji={theme?.emoji}
        accent={accent}
      />
      <MessageList messages={messages} accent={accent} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
});
