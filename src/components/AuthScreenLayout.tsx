/**
 * Shared layout for Sign In / Sign Up: safe area, decorative background,
 * keyboard avoidance and a scrollable, centred content column.
 *
 * @format
 */

import React, { type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DecorativeBackground from './DecorativeBackground';
import { colors } from '../theme/colors';

export default function AuthScreenLayout({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.screen}>
      <DecorativeBackground />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: '100%',
    overflow: 'hidden',
    backgroundColor: colors.background,
  },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: 38,
    paddingVertical: 36,
    zIndex: 1,
  },
});
