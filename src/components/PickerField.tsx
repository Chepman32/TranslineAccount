import { Picker } from '@react-native-picker/picker';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '../theme';

type PickerOption = {
  label: string;
  value: string;
};

type PickerFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: PickerOption[];
  placeholder: string;
  error?: string;
};

export function PickerField({
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
}: PickerFieldProps) {
  const theme = useAppTheme();
  const styles = makeStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.pickerShell, error && styles.inputError]}>
        <Picker
          dropdownIconColor={theme.colors.textMuted}
          onValueChange={selected => onChange(String(selected))}
          selectedValue={value}
          style={styles.picker}>
          <Picker.Item color={theme.colors.textMuted} label={placeholder} value="" />
          {options.map(option => (
            <Picker.Item
              color={theme.colors.text}
              key={option.value}
              label={option.label}
              value={option.value}
            />
          ))}
        </Picker>
      </View>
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
      gap: 7,
    },
    label: {
      color: theme.colors.text,
      fontSize: 14,
      fontWeight: '700',
    },
    pickerShell: {
      backgroundColor: theme.colors.input,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.m,
      borderWidth: 1,
      justifyContent: 'center',
      minHeight: 52,
      overflow: 'hidden',
    },
    inputError: {
      borderColor: theme.colors.danger,
    },
    picker: {
      color: theme.colors.text,
    },
    error: {
      color: theme.colors.danger,
      fontSize: 13,
      lineHeight: 18,
    },
  });
