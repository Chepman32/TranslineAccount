import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

import { useAppTheme } from '../theme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

type AppButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: ButtonVariant;
  style?: ViewStyle;
  testID?: string;
};

export function AppButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  style,
  testID,
}: AppButtonProps) {
  const theme = useAppTheme();
  const styles = makeStyles(theme);
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? theme.colors.onPrimary : theme.colors.primary}
        />
      ) : (
        <Text style={[styles.text, styles[`${variant}Text`]]}>{title}</Text>
      )}
    </Pressable>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    base: {
      alignItems: 'center',
      borderRadius: theme.radius.m,
      minHeight: 52,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.l,
    },
    primary: {
      backgroundColor: theme.colors.primary,
    },
    secondary: {
      backgroundColor: theme.colors.surfaceMuted,
      borderColor: theme.colors.border,
      borderWidth: StyleSheet.hairlineWidth,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    danger: {
      backgroundColor: theme.colors.danger,
    },
    disabled: {
      backgroundColor: theme.colors.disabled,
      opacity: 0.8,
    },
    pressed: {
      opacity: 0.78,
      transform: [{ scale: 0.99 }],
    },
    text: {
      fontSize: 16,
      fontWeight: '700',
    },
    primaryText: {
      color: theme.colors.onPrimary,
    },
    secondaryText: {
      color: theme.colors.primaryPressed,
    },
    ghostText: {
      color: theme.colors.primaryPressed,
    },
    dangerText: {
      color: theme.colors.onPrimary,
    },
  });
