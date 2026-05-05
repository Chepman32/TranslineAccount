import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';

import { useAppTheme } from '../theme';
import { formatDate } from '../utils/format';
import { parseIsoDate, toIsoDate } from '../utils/date';

type DateFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  maximumDate?: Date;
  minimumDate?: Date;
};

export function DateField({
  label,
  value,
  onChange,
  error,
  maximumDate,
  minimumDate,
}: DateFieldProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [draftDate, setDraftDate] = useState(parseIsoDate(value) ?? new Date(1990, 0, 1));
  const theme = useAppTheme();
  const styles = makeStyles(theme);
  const selected = parseIsoDate(value) ?? new Date(1990, 0, 1);

  const openPicker = () => {
    setDraftDate(selected);
    setOpen(true);
  };

  const handleAndroidChange = (_event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === 'android') {
      setOpen(false);
    }

    if (date) {
      onChange(toIsoDate(date));
    }
  };

  const handleIosChange = (_event: DateTimePickerEvent, date?: Date) => {
    if (date) {
      setDraftDate(date);
    }
  };

  const applyIosDate = () => {
    onChange(toIsoDate(draftDate));
    setOpen(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={openPicker}
        style={[styles.input, error && styles.inputError]}>
        <Text style={[styles.value, !value && styles.placeholder]}>
          {value ? formatDate(value) : 'DD.MM.YYYY'}
        </Text>
      </Pressable>
      {open && Platform.OS === 'android' ? (
        <DateTimePicker
          display="default"
          maximumDate={maximumDate}
          minimumDate={minimumDate}
          mode="date"
          onChange={handleAndroidChange}
          value={selected}
        />
      ) : null}
      <Modal
        animationType="fade"
        onRequestClose={() => setOpen(false)}
        transparent
        visible={open && Platform.OS === 'ios'}>
        <View style={styles.modalOverlay}>
          <Pressable
            accessibilityRole="button"
            onPress={() => setOpen(false)}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Pressable onPress={() => setOpen(false)} style={styles.modalButton}>
                <Text style={styles.modalAction}>{t('common.cancel')}</Text>
              </Pressable>
              <Text numberOfLines={1} style={styles.modalTitle}>
                {label}
              </Text>
              <Pressable onPress={applyIosDate} style={styles.modalButton}>
                <Text style={[styles.modalAction, styles.modalActionPrimary]}>
                  {t('common.done')}
                </Text>
              </Pressable>
            </View>
            <DateTimePicker
              display="spinner"
              maximumDate={maximumDate}
              minimumDate={minimumDate}
              mode="date"
              onChange={handleIosChange}
              style={styles.picker}
              value={draftDate}
            />
          </View>
        </View>
      </Modal>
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
    input: {
      backgroundColor: theme.colors.input,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.m,
      borderWidth: 1,
      justifyContent: 'center',
      minHeight: 52,
      paddingHorizontal: theme.spacing.m,
    },
    inputError: {
      borderColor: theme.colors.danger,
    },
    value: {
      color: theme.colors.text,
      fontSize: 16,
    },
    placeholder: {
      color: theme.colors.textMuted,
    },
    error: {
      color: theme.colors.danger,
      fontSize: 13,
      lineHeight: 18,
    },
    modalOverlay: {
      backgroundColor: 'rgba(0, 0, 0, 0.45)',
      flex: 1,
      justifyContent: 'flex-end',
    },
    modalSheet: {
      backgroundColor: theme.colors.surface,
      borderTopLeftRadius: theme.radius.xl,
      borderTopRightRadius: theme.radius.xl,
      paddingBottom: theme.spacing.l,
    },
    modalHeader: {
      alignItems: 'center',
      borderBottomColor: theme.colors.border,
      borderBottomWidth: StyleSheet.hairlineWidth,
      flexDirection: 'row',
      minHeight: 52,
      paddingHorizontal: theme.spacing.m,
    },
    modalButton: {
      minWidth: 72,
      paddingVertical: theme.spacing.m,
    },
    modalAction: {
      color: theme.colors.textMuted,
      fontSize: 16,
      fontWeight: '700',
    },
    modalActionPrimary: {
      color: theme.colors.primaryPressed,
      textAlign: 'right',
    },
    modalTitle: {
      color: theme.colors.text,
      flex: 1,
      fontSize: 16,
      fontWeight: '800',
      textAlign: 'center',
    },
    picker: {
      alignSelf: 'stretch',
    },
  });
