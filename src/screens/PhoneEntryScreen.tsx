import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaskedTextInput } from 'react-native-mask-text';
import { useTranslation } from 'react-i18next';

import { AppButton } from '../components/AppButton';
import { AppHeader } from '../components/AppHeader';
import { Screen } from '../components/Screen';
import { demoSmsRequestDelayMs } from '../config/demo';
import { RootStackParamList } from '../navigation/types';
import { useAppTheme } from '../theme';
import {
  isValidKzPhoneDigits,
  kzMaskedPhoneLocalDigits,
  toE164Phone,
  toKzPhoneDigits,
} from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'PhoneEntry'>;

export function PhoneEntryScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [localPhone, setLocalPhone] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);

  const fullPhoneDigits = toKzPhoneDigits(localPhone);
  const valid = isValidKzPhoneDigits(fullPhoneDigits);
  const showError = touched && localPhone.length > 0 && !valid;

  const submit = () => {
    if (!valid) {
      setTouched(true);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('RoleSelection', {
        phone: toE164Phone(fullPhoneDigits),
      });
    }, demoSmsRequestDelayMs);
  };

  return (
    <Screen
      footer={
        <AppButton
          disabled={!valid}
          loading={loading}
          onPress={submit}
          testID="phone-submit"
          title={t('phone.submit')}
        />
      }
      testID="phone-screen">
      <AppHeader
        canGoBack={false}
        step={t('phone.step')}
        subtitle={t('phone.subtitle')}
        title={t('phone.title')}
      />

      <View style={styles.heroCard}>
        <Text style={styles.heroTitle}>{t('common.appName')}</Text>
        <Text style={styles.heroText}>{t('phone.body')}</Text>
      </View>

      <View style={styles.fieldBlock}>
        <Text style={styles.label}>{t('phone.label')}</Text>
        <MaskedTextInput
          autoComplete="tel"
          keyboardType="phone-pad"
          mask="+7 (999) 999-99-99"
          onBlur={() => setTouched(true)}
          onChangeText={masked =>
            setLocalPhone(kzMaskedPhoneLocalDigits(masked))
          }
          placeholder={t('phone.placeholder')}
          placeholderTextColor={theme.colors.textMuted}
          selectionColor={theme.colors.primary}
          style={[styles.input, showError && styles.inputError]}
          testID="phone-input"
          textContentType="telephoneNumber"
          value={localPhone}
        />
        <Text style={[styles.hint, showError && styles.error]}>
          {showError ? t('phone.invalid') : t('phone.hint')}
        </Text>
      </View>
    </Screen>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    heroCard: {
      backgroundColor: theme.colors.surfaceMuted,
      borderRadius: theme.radius.l,
      gap: theme.spacing.s,
      marginBottom: theme.spacing.xl,
      padding: theme.spacing.l,
    },
    heroTitle: {
      color: theme.colors.primaryPressed,
      fontSize: 17,
      fontWeight: '900',
    },
    heroText: {
      color: theme.colors.text,
      fontSize: 16,
      lineHeight: 23,
    },
    fieldBlock: {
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
      color: theme.colors.text,
      fontSize: 18,
      fontWeight: '700',
      minHeight: 54,
      paddingHorizontal: theme.spacing.m,
    },
    inputError: {
      borderColor: theme.colors.danger,
    },
    hint: {
      color: theme.colors.textMuted,
      fontSize: 13,
      lineHeight: 18,
    },
    error: {
      color: theme.colors.danger,
    },
  });
