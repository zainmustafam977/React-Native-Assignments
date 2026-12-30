/**
 * Task 1 — Sign In screen. A valid form opens the Task 2 bottom-tab screens.
 * UI/navigation only: there is no real authentication backend.
 *
 * @format
 */

import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppButton,
  AppTextInput,
  AuthHeader,
  AuthScreenLayout,
  FormError,
} from '../components';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../navigation/types';
import { isValidIdentifier, isValidPassword } from '../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>;

export default function SignInScreen({ navigation }: Props) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogIn = () => {
    if (!identifier.trim() || !password.trim()) {
      setError('Please enter your email/phone number and password.');
      return;
    }
    if (!isValidIdentifier(identifier)) {
      setError('Please enter a valid email address or phone number.');
      return;
    }
    if (!isValidPassword(password)) {
      setError('Password must be 6 to 64 characters.');
      return;
    }
    setError('');
    navigation.replace('Main', { userName: 'User', identifier: identifier.trim() });
  };

  return (
    <AuthScreenLayout>
    <AuthHeader title="Sign In" onBack={() => navigation.goBack()} />
    <View style={styles.fieldSpacing}>
      <AppTextInput
        label="Email or phone number"
        placeholder="E-mail or phone number"
        value={identifier}
        onChangeText={text => {
          setIdentifier(text);
          setError('');
        }}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
        textContentType="username"
        returnKeyType="next"
      />
    </View>
    <View style={styles.fieldSpacing}>
      <AppTextInput
        label="Password"
        placeholder="Password"
        value={password}
        onChangeText={text => {
          setPassword(text);
          setError('');
        }}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="password"
        textContentType="password"
        returnKeyType="done"
        onSubmitEditing={handleLogIn}
      />
    </View>
    <FormError message={error} />
    <AppButton title="Log in" onPress={handleLogIn} />
    <Text style={styles.or}>OR</Text>
    <AppButton
      title="Login with Facebook"
      variant="facebook"
      onPress={() =>
        navigation.replace('Main', {
          userName: 'Facebook User',
          identifier: 'Facebook account',
        })
      }
    />
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  fieldSpacing: { marginBottom: 18 },
  or: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 24,
  },
});
