// Theme tokens for the Messages Directory app — playful edition.
// Warm, candy-bright palette with soft surfaces and rounded everything.
export const COLORS = {
  primary: '#FF6B9D',      // bubblegum pink (primary accent)
  primaryDeep: '#E84B86',  // deeper pink for pressed / shadows
  bubble: '#FFF0F6',       // incoming bubble (soft blush)
  background: '#FFF6EC',   // warm cream canvas
  backgroundAlt: '#FFE8D6',// peach band behind the grid
  white: '#FFFFFF',
  textDark: '#3A2E39',     // warm near-black
  textMuted: '#9A8C97',
  bubbleText: '#3A2E39',
  primaryLight: '#FFE3EF',
  shadow: '#C76B97',
  sunshine: '#FFC93C',     // accent confetti yellow
};

// Per-directory playful gradients (top -> bottom) + a soft tint for labels.
export const CARD_THEMES: Record<
  string,
  { from: string; to: string; tint: string; emoji: string }
> = {
  you:     { from: '#FF9A6B', to: '#FF6B6B', tint: '#FFE6DD', emoji: '🦄' },
  home:    { from: '#5EE7C4', to: '#2BB7A3', tint: '#DDF7F0', emoji: '🏡' },
  love:    { from: '#FF8FB1', to: '#FF5E8A', tint: '#FFE1EB', emoji: '💖' },
  family:  { from: '#A18CD1', to: '#7C6BD6', tint: '#ECE6FA', emoji: '🧸' },
  friends: { from: '#FFD56B', to: '#FF9F45', tint: '#FFF1D6', emoji: '🎉' },
  school:  { from: '#5BD1E8', to: '#3DA8E8', tint: '#DDF2FB', emoji: '🎒' },
};

// Gentle tilt per card so the grid feels hand-placed and playful.
export const TILT = [-3, 3, 2.5, -2.5, -2, 3];

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const RADIUS = {
  sm: 10,
  md: 20,
  lg: 28,
  xl: 36,
  pill: 999,
};
