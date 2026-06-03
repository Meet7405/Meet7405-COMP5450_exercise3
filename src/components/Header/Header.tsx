import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS } from '../../theme/colors';

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  emoji?: string;
  accent?: string;
};

// Playful top bar: rounded bottom corners, bubbly title, round back button.
export default function Header({ title, subtitle, onBack, emoji, accent }: Props) {
  const bg = accent || COLORS.primary;
  return (
    <View style={[styles.header, { backgroundColor: bg }]}>
      <View style={styles.rowTop}>
        {onBack ? (
          <Pressable
            onPress={onBack}
            style={({ pressed }) => [
              styles.backBtn,
              { transform: [{ scale: pressed ? 0.9 : 1 }] },
            ]}
          >
            <Ionicons name="chevron-back" size={24} color={bg} />
          </Pressable>
        ) : (
          <View style={styles.backBtn} />
        )}

        <View style={styles.titleWrap}>
          <Text style={styles.title}>
            {emoji ? `${emoji} ` : ''}
            {title}
          </Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>

        <View style={styles.backBtn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: SPACING.xl + SPACING.lg,
    paddingBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
    borderBottomLeftRadius: RADIUS.xl,
    borderBottomRightRadius: RADIUS.xl,
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  rowTop: { flexDirection: 'row', alignItems: 'center' },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: { flex: 1, alignItems: 'center' },
  title: { color: COLORS.white, fontSize: 24, fontWeight: '900', letterSpacing: 0.4 },
  subtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 3,
  },
});
