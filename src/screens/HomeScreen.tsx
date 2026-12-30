/**
 * Task 2 — Home tab screen.
 *
 * @format
 */

import React from 'react';
import { StyleSheet, Text } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { InfoCard, TabScreenLayout } from '../components';
import { colors } from '../theme/colors';
import type { MainTabParamList } from '../navigation/types';

type Props = BottomTabScreenProps<MainTabParamList, 'Home'>;

export default function HomeScreen({ route }: Props) {
  const userName = route.params?.userName || 'User';
  return (
    <TabScreenLayout
      icon="home"
      title="Home Screen"
      message={`Welcome to Home Screen, ${userName}!`}>
      <InfoCard>
        <Text style={styles.cardTitle}>Bottom Tab Navigation</Text>
        <Text style={styles.cardText}>
          Use the tabs below to move between Home, Profile, Settings and About.
          The selected tab icon and label change colour.
        </Text>
      </InfoCard>
    </TabScreenLayout>
  );
}

const styles = StyleSheet.create({
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  cardText: { fontSize: 15, lineHeight: 22, color: colors.muted },
});
