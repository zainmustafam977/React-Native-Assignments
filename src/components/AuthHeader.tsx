/**
 * Back arrow + red heading, matching the Sign In / Sign Up design.
 *
 * @format
 */

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme/colors';

type Props = {
  title: string;
  onBack: () => void;
};

export default function AuthHeader({ title, onBack }: Props) {
  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Go back to Welcome screen"
        hitSlop={12}
        onPress={onBack}
        style={styles.backButton}>
        <Ionicons name="chevron-back" size={28} color={colors.primary} />
      </Pressable>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  backButton: { alignSelf: 'flex-start', marginLeft: -8, marginBottom: 18 },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 34,
  },
});
