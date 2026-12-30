/**
 * Task 2 — Profile tab screen.
 *
 * @format
 */

import React from 'react';
import { StyleSheet, Text } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { InfoCard, LogOutButton, TabScreenLayout } from '../components';
import { colors } from '../theme/colors';
import type { MainTabParamList } from '../navigation/types';

type Props = BottomTabScreenProps<MainTabParamList, 'Profile'>;

export default function ProfileScreen({ route }: Props) {
  const userName = route.params?.userName || 'User';
  const identifier = route.params?.identifier || 'Not provided';
  return (
    <TabScreenLayout
      icon="person"
      title="Profile Screen"
      message="Welcome to Profile Screen">
      <InfoCard>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{userName}</Text>
        <Text style={[styles.label, styles.secondLabel]}>Email / Phone</Text>
        <Text style={styles.value}>{identifier}</Text>
      </InfoCard>
      <LogOutButton />
    </TabScreenLayout>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primaryDark,
    marginBottom: 5,
  },
  secondLabel: { marginTop: 18 },
  value: { fontSize: 16, color: colors.text },
});
