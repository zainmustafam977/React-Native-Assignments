/**
 * Reusable pill-shaped input field used on Sign In and Sign Up screens.
 * - Has a real accessibility label (not placeholder-only).
 * - Focused field gets a coral border.
 * - Password fields get a show/hide eye button.
 *
 * @format
 */

import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme/colors';

type Props = TextInputProps & {
  label: string;
};

export default function AppTextInput({ label, secureTextEntry, ...props }: Props) {
  const [focused, setFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = !!secureTextEntry;

  return (
    <View style={[styles.wrapper, focused && styles.wrapperFocused]}>
      <TextInput
        {...props}
        accessibilityLabel={label}
        secureTextEntry={isPassword && !passwordVisible}
        placeholderTextColor={colors.muted}
        onFocus={event => {
          setFocused(true);
          props.onFocus?.(event);
        }}
        onBlur={event => {
          setFocused(false);
          props.onBlur?.(event);
        }}
        style={styles.input}
      />
      {isPassword && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
          hitSlop={10}
          onPress={() => setPasswordVisible(visible => !visible)}
          style={styles.eyeButton}>
          <Ionicons
            name={passwordVisible ? 'eye-off-outline' : 'eye-outline'}
            size={22}
            color={colors.muted}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 25,
    paddingHorizontal: 20,
    backgroundColor: colors.inputBackground,
  },
  wrapperFocused: { borderColor: colors.primary },
  input: {
    flex: 1,
    minHeight: 48,
    fontSize: 15,
    color: colors.text,
  },
  eyeButton: { paddingLeft: 10 },
});
