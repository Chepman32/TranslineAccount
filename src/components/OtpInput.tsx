import React, { useRef } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useAppTheme } from '../theme';

type OtpInputProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

export function OtpInput({ value, onChange, error }: OtpInputProps) {
  const inputRef = useRef<TextInput>(null);
  const theme = useAppTheme();
  const styles = makeStyles(theme);
  const digits = Array.from({ length: 6 }, (_, index) => value[index] ?? '');

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityLabel="SMS verification code"
        accessibilityRole="button"
        onPress={() => inputRef.current?.focus()}
        style={styles.cells}>
        {digits.map((digit, index) => (
          <View
            key={index}
            style={[
              styles.cell,
              index === value.length && styles.activeCell,
              error && styles.errorCell,
            ]}>
            <Text style={styles.digit}>{digit}</Text>
          </View>
        ))}
      </Pressable>
      <TextInput
        autoFocus
        caretHidden
        keyboardType="number-pad"
        maxLength={6}
        onChangeText={next =>
          onChange(next.replace(/\D/g, '').slice(0, 6))
        }
        ref={inputRef}
        style={styles.hiddenInput}
        textContentType="oneTimeCode"
        value={value}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    container: {
      gap: theme.spacing.s,
    },
    cells: {
      flexDirection: 'row',
      gap: theme.spacing.s,
      justifyContent: 'space-between',
    },
    cell: {
      alignItems: 'center',
      aspectRatio: 1,
      backgroundColor: theme.colors.input,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.m,
      borderWidth: 1,
      flex: 1,
      justifyContent: 'center',
    },
    activeCell: {
      borderColor: theme.colors.primary,
      borderWidth: 2,
    },
    errorCell: {
      borderColor: theme.colors.danger,
    },
    digit: {
      color: theme.colors.text,
      fontSize: 22,
      fontWeight: '800',
    },
    hiddenInput: {
      height: 1,
      opacity: 0,
      position: 'absolute',
      width: 1,
    },
    error: {
      color: theme.colors.danger,
      fontSize: 13,
      lineHeight: 18,
      textAlign: 'center',
    },
  });
