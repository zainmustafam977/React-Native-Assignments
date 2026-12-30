/**
 * Reusable pill button (Component Driven Development).
 * variant: 'primary' (filled red) | 'outline' (white/red) | 'facebook' (blue)
 *
 * @format
 */

import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'facebook';
};

export default function AppButton({ title, onPress, variant = 'primary' }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed,
      ]}>
      <Text
        style={[styles.text, variant === 'outline' && styles.outlineText]}
        maxFontSizeMultiplier={1.4}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    minHeight: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  primary: { backgroundColor: colors.primary },
  outline: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  facebook: { backgroundColor: colors.facebook },
  pressed: { opacity: 0.82 },
  text: { color: '#FFFFFF', fontSize: 15, fontWeight: '600', textAlign: 'center' },
  outlineText: { color: colors.primaryDark },
});
