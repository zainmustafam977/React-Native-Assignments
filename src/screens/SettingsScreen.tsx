/**
 * Task 2 — Settings tab screen.
 *
 * @format
 */

import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { InfoCard, LogOutButton, SettingRow, TabScreenLayout } from '../components';
import { colors } from '../theme/colors';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);

  return (
    <TabScreenLayout
      icon="settings"
      title="Settings Screen"
      message="Welcome to Settings Screen">
      <InfoCard style={styles.card}>
        <SettingRow
          label="Notifications"
          value={notifications}
          onValueChange={setNotifications}
        />
        <View style={styles.divider} />
        <SettingRow
          label="Email Updates"
          value={emailUpdates}
          onValueChange={setEmailUpdates}
        />
      </InfoCard>
      <LogOutButton />
    </TabScreenLayout>
  );
}

const styles = StyleSheet.create({
  card: { paddingHorizontal: 22, paddingVertical: 8 },
  divider: { height: 1, backgroundColor: colors.border, opacity: 0.55 },
});
