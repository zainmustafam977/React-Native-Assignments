/**
 * One settings row: label on the left, toggle on the right.
 *
 * @format
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Toggle from './Toggle';
import { colors } from '../theme/colors';

type Props = {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
};

export default function SettingRow({ label, value, onValueChange }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowText}>{label}</Text>
      <Toggle label={label} value={value} onValueChange={onValueChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowText: { fontSize: 16, color: colors.text },
});
