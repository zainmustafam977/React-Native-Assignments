/**
 * Shared card container used by the tab screens.
 *
 * @format
 */

import React, { type ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  children: ReactNode;
  style?: ViewStyle;
};

export default function InfoCard({ children, style }: Props) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: colors.cardBackground,
    borderRadius: 20,
    padding: 22,
  },
});
