/**
 * Coral corner accents, like the reference design.
 * The container clips everything (overflow: 'hidden') and the shapes stay
 * inside the screen, so they can never widen the layout or cause
 * horizontal scrolling. pointerEvents="none" so they never block taps.
 *
 * @format
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

export default function DecorativeBackground() {
  return (
    <View pointerEvents="none" style={styles.container}>
      <View style={styles.topCircle} />
      <View style={styles.bottomLeft} />
      <View style={styles.bottomRight} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
  topCircle: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.primary,
    opacity: 0.08,
  },
  bottomLeft: {
    position: 'absolute',
    left: -55,
    bottom: -75,
    width: 120,
    height: 190,
    borderRadius: 24,
    backgroundColor: colors.primary,
    opacity: 0.9,
    transform: [{ rotate: '22deg' }],
  },
  bottomRight: {
    position: 'absolute',
    right: -60,
    bottom: -80,
    width: 125,
    height: 200,
    borderRadius: 24,
    backgroundColor: colors.primary,
    opacity: 0.9,
    transform: [{ rotate: '-22deg' }],
  },
});
