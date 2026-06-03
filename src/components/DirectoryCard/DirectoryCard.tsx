import React from 'react';
import { Pressable, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, CARD_THEMES } from '../../theme/colors';
import { Directory } from '../../data/messages';

type Props = {
  directory: Directory;
  onPress: (directory: Directory) => void;
  tilt?: number;
};

// A playful squircle tile: layered gradient-ish surface, emoji badge,
// big icon, and a gentle tilt so the grid feels hand-placed.
export default function DirectoryCard({ directory, onPress, tilt = 0 }: Props) {
  const theme = CARD_THEMES[directory.id];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.wrap,
        { transform: [{ rotate: `${tilt}deg` }, { scale: pressed ? 0.95 : 1 }] },
      ]}
      onPress={() => onPress(directory)}
    >
      <View style={[styles.shadow, { backgroundColor: theme.to }]}>
        <View style={[styles.card, { backgroundColor: theme.from }]}>
          {/* soft highlight blob for a candy / glossy feel */}
          <View style={[styles.blob, { backgroundColor: theme.to }]} />
          <View style={styles.emojiBadge}>
            <Text style={styles.emoji}>{theme.emoji}</Text>
          </View>
          <Ionicons name={directory.icon} size={40} color={COLORS.white} />
        </View>
      </View>
      <View style={[styles.labelPill, { backgroundColor: theme.tint }]}>
        <Text style={[styles.label, { color: directory.color }]}>
          {directory.title}
        </Text>
      </View>
    </Pressable>
  );
}

const SIZE = 116;

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: SPACING.md,
  },
  shadow: {
    borderRadius: RADIUS.xl,
    paddingBottom: 6,
    paddingRight: 6,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  card: {
    width: SIZE,
    height: SIZE,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    width: SIZE * 0.9,
    height: SIZE * 0.9,
    borderRadius: RADIUS.pill,
    bottom: -SIZE * 0.45,
    right: -SIZE * 0.35,
    opacity: 0.55,
  },
  emojiBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 30,
    height: 30,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 16 },
  labelPill: {
    marginTop: SPACING.sm + 2,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  label: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});
