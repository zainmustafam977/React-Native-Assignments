/**
 * Inline form error message, announced to screen readers.
 *
 * @format
 */

import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';

export default function FormError({ message }: { message: string }) {
  if (!message) {
    return null;
  }
  return (
    <Text style={styles.error} accessibilityLiveRegion="polite">
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  error: {
    color: colors.error,
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center',
  },
});
