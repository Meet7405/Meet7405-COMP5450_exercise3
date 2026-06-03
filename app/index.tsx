import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, type Href } from 'expo-router';
import Header from '@/src/components/Header/Header';
import DirectoryGrid from '@/src/components/DirectoryGrid/DirectoryGrid';
import { DIRECTORIES, Directory } from '@/src/data/messages';
import { COLORS } from '@/src/theme/colors';

// Landing screen: shows the playful grid of directories
export default function HomeScreen() {
  const router = useRouter();

  const openDirectory = (directory: Directory) => {
    router.push(`/messages/${directory.id}` as Href);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <Header
        title="My Little Inbox"
        subtitle="Tap a bubble to peek inside ✨"
      />
      <View style={styles.body}>
        <DirectoryGrid directories={DIRECTORIES} onSelect={openDirectory} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  body: { flex: 1 },
});
