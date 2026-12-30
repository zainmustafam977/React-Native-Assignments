/**
 * Task 2 — About tab screen.
 *
 * @format
 */

import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { InfoCard, TabScreenLayout } from '../components';
import { colors } from '../theme/colors';
import { STUDENT } from '../config/student';

export default function AboutScreen() {
  return (
    <TabScreenLayout
      icon="information-circle"
      title="About Screen"
      message="Welcome to About Screen">
      <InfoCard>
        <Text style={styles.cardTitle}>Mobile Application Development</Text>
        <Text style={styles.cardText}>
          Assignment 3 demonstrates Stack Navigation for Welcome, Sign In and
          Sign Up screens, plus Bottom Tab Navigation for Home, Profile,
          Settings and About screens using React Navigation and vector icons.
        </Text>
      </InfoCard>
      <InfoCard style={styles.studentCard}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{STUDENT.name}</Text>
        <Text style={[styles.label, styles.secondLabel]}>ID</Text>
        <Text style={styles.value}>{STUDENT.id}</Text>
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
  studentCard: { marginTop: 20 },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primaryDark,
    marginBottom: 5,
  },
  secondLabel: { marginTop: 18 },
  value: { fontSize: 16, color: colors.text },
});
