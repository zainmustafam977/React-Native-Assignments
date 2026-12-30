/**
 * Task 1 — Welcome screen with Log In and Sign Up buttons.
 *
 * @format
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton, DecorativeBackground } from '../components';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.screen}>
      <DecorativeBackground />
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Say hello to your new app
        </Text>
        <View style={styles.buttonSpacing}>
          <AppButton title="Log In" onPress={() => navigation.navigate('SignIn')} />
        </View>
        <AppButton
          title="Sign Up"
          variant="outline"
          onPress={() => navigation.navigate('SignUp')}
        />
      </View>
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
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 460,
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: 42,
    zIndex: 1,
  },
  title: {
    fontSize: 27,
    lineHeight: 35,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 42,
  },
  buttonSpacing: { marginBottom: 16 },
});
