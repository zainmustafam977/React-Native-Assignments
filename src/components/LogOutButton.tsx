/**
 * Shared Log Out button: resets the root stack back to Welcome.
 *
 * @format
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import AppButton from './AppButton';
import type { RootStackParamList } from '../navigation/types';

export default function LogOutButton() {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <View style={styles.spacing}>
      <AppButton
        title="Log Out"
        variant="outline"
        onPress={() =>
          navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  spacing: { width: '100%', marginTop: 24 },
});
