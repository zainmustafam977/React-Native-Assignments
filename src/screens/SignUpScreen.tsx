/**
 * Task 1 — Sign Up / Create new account screen.
 * UI/navigation only: there is no real authentication backend.
 *
 * @format
 */

import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppButton,
  AppTextInput,
  AuthHeader,
  AuthScreenLayout,
  FormError,
} from '../components';
import type { RootStackParamList } from '../navigation/types';
import {
  isValidEmail,
  isValidFullName,
  isValidPassword,
  isValidPhone,
} from '../utils/validation';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export default function SignUpScreen({ navigation }: Props) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const update =
    (setter: React.Dispatch<React.SetStateAction<string>>) => (text: string) => {
      setter(text);
      setError('');
    };

  const handleSignUp = () => {
    if (!fullName.trim() || !phoneNumber.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (!isValidFullName(fullName)) {
      setError('Please enter your full name (letters only).');
      return;
    }
    if (!isValidPhone(phoneNumber)) {
      setError('Please enter a valid phone number (10-15 digits).');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!isValidPassword(password)) {
      setError('Password must be 6 to 64 characters.');
      return;
    }
    setError('');
    navigation.replace('Main', {
      userName: fullName.trim(),
      identifier: email.trim(),
    });
  };

  return (
    <AuthScreenLayout>
    <AuthHeader title="Create new account" onBack={() => navigation.goBack()} />
    <View style={styles.fieldSpacing}>
      <AppTextInput
        label="Full name"
        placeholder="Full Name"
        value={fullName}
        onChangeText={update(setFullName)}
        autoCapitalize="words"
        autoComplete="name"
        textContentType="name"
        returnKeyType="next"
      />
    </View>
    <View style={styles.fieldSpacing}>
      <AppTextInput
        label="Phone number"
        placeholder="Phone Number"
        value={phoneNumber}
        onChangeText={update(setPhoneNumber)}
        keyboardType="phone-pad"
        autoComplete="tel"
        textContentType="telephoneNumber"
        returnKeyType="next"
      />
    </View>
    <View style={styles.fieldSpacing}>
      <AppTextInput
        label="Email address"
        placeholder="E-mail Address"
        value={email}
        onChangeText={update(setEmail)}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
      />
    </View>
    <View style={styles.fieldSpacing}>
      <AppTextInput
        label="Password"
        placeholder="Password"
        value={password}
        onChangeText={update(setPassword)}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="done"
        onSubmitEditing={handleSignUp}
      />
    </View>
    <FormError message={error} />
    <AppButton title="Sign Up" onPress={handleSignUp} />
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  fieldSpacing: { marginBottom: 18 },
});
