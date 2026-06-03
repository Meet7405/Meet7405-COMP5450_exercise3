import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../theme/colors';
import { Message } from '../../data/messages';

type Props = { message: Message; accent?: string };

// A bubbly chat message. "mine" sits right in the accent colour with a tail;
// incoming sits left in soft blush with the sender name.
export default function MessageBubble({ message, accent }: Props) {
  const isMine = message.mine;
  const mineColor = accent || COLORS.primary;

  return (
    <View style={[styles.row, isMine ? styles.rowRight : styles.rowLeft]}>
      {!isMine && <View style={[styles.tailLeft]} />}
      <View
        style={[
          styles.bubble,
          isMine
            ? [styles.mine, { backgroundColor: mineColor }]
            : styles.theirs,
        ]}
      >
        {!isMine && (
          <Text style={[styles.sender, { color: mineColor }]}>
            {message.sender}
          </Text>
        )}
        <Text style={[styles.text, isMine && styles.textMine]}>
          {message.text}
        </Text>
        <Text style={[styles.time, isMine && styles.timeMine]}>
          {message.time}
        </Text>
      </View>
      {isMine && <View style={[styles.tailRight, { backgroundColor: mineColor }]} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: SPACING.xs + 2,
    paddingHorizontal: SPACING.md,
  },
  rowRight: { justifyContent: 'flex-end' },
  rowLeft: { justifyContent: 'flex-start' },
  bubble: {
    maxWidth: '76%',
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.lg,
  },
  theirs: {
    backgroundColor: COLORS.bubble,
    borderBottomLeftRadius: RADIUS.sm,
  },
  mine: {
    borderBottomRightRadius: RADIUS.sm,
  },
  // little rounded tails to make bubbles feel chatty
  tailLeft: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.bubble,
    marginRight: -6,
    marginBottom: 2,
  },
  tailRight: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginLeft: -6,
    marginBottom: 2,
  },
  sender: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 2,
  },
  text: {
    fontSize: 15,
    color: COLORS.bubbleText,
    lineHeight: 21,
  },
  textMine: { color: COLORS.white },
  time: {
    fontSize: 10,
    color: COLORS.textMuted,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  timeMine: { color: 'rgba(255,255,255,0.85)' },
});
