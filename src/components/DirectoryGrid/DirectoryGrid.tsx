import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import DirectoryCard from '../DirectoryCard/DirectoryCard';
import { SPACING, TILT } from '../../theme/colors';
import { Directory } from '../../data/messages';

type Props = {
  directories: Directory[];
  onSelect: (directory: Directory) => void;
};

// Lays out the directories in a responsive 2-column grid with playful tilts
export default function DirectoryGrid({ directories, onSelect }: Props) {
  return (
    <FlatList
      data={directories}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <DirectoryCard
          directory={item}
          onPress={onSelect}
          tilt={TILT[index % TILT.length]}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.sm,
    alignItems: 'center',
  },
  row: {
    justifyContent: 'center',
  },
});
