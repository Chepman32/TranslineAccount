import { CommonActions } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { AppButton } from '../components/AppButton';
import { AppHeader } from '../components/AppHeader';
import { OtpInput } from '../components/OtpInput';
import { Screen } from '../components/Screen';
import {
  demoSmsCode,
  demoSmsResendCooldownSeconds,
  demoSmsVerificationDelayMs,
} from '../config/demo';
import { RootStackParamList } from '../navigation/types';
import { useAppTheme } from '../theme';
import { maskPhoneForDisplay } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'SmsVerification'>;

export function SmsVerificationScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [code, setCode] = useState('');
  const [seconds, setSeconds] = useState(demoSmsResendCooldownSeconds);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (seconds === 0) {
      return;
    }

    const id = setInterval(() => {
      setSeconds(current => Math.max(0, current - 1));
    }, 1000);

    return () => clearInterval(id);
  }, [seconds]);

  const backToPhone = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'PhoneEntry' }],
      }),
    );
  };

  const verify = () => {
    setError('');
    setNotice('');
    setChecking(true);

    setTimeout(() => {
      setChecking(false);

      if (code === demoSmsCode) {
        navigation.navigate('Registration', {
          phone: route.params.phone,
          role: route.params.role,
          mode: 'new',
        });
        return;
      }

      setError(t('sms.wrongCode', { code: demoSmsCode }));
    }, demoSmsVerificationDelayMs);
  };

  const resend = () => {
    setSeconds(demoSmsResendCooldownSeconds);
    setCode('');
    setError('');
    setNotice(t('sms.resent'));
  };

  return (
    <Screen
      footer={
        <View style={styles.footer}>
          <AppButton
            disabled={code.length !== 6}
            loading={checking}
            onPress={verify}
            title={t('sms.submit')}
          />
          <AppButton onPress={backToPhone} title={t('common.back')} variant="ghost" />
        </View>
      }>
      <AppHeader
        onBack={backToPhone}
        step={t('sms.step')}
        subtitle={t('sms.subtitle')}
        title={t('sms.title')}
      />

      <View style={styles.card}>
        <Text style={styles.sentTo}>
          {t('sms.sentTo', { phone: maskPhoneForDisplay(route.params.phone) })}
        </Text>
        <Text style={styles.label}>{t('sms.codeLabel')}</Text>
        <OtpInput error={error} onChange={setCode} value={code} />
        {notice ? <Text style={styles.notice}>{notice}</Text> : null}

        <View style={styles.resendArea}>
          {seconds > 0 ? (
            <Text style={styles.resendText}>
              {t('sms.resendIn', { seconds })}
            </Text>
          ) : (
            <AppButton
              onPress={resend}
              title={t('sms.resend')}
              variant="secondary"
            />
          )}
        </View>
      </View>
    </Screen>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.l,
      borderWidth: StyleSheet.hairlineWidth,
      gap: theme.spacing.l,
      padding: theme.spacing.l,
      shadowColor: theme.colors.shadow,
      shadowOpacity: theme.dark ? 0 : 0.1,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 8 },
    },
    sentTo: {
      color: theme.colors.textMuted,
      fontSize: 15,
      lineHeight: 21,
    },
    label: {
      color: theme.colors.text,
      fontSize: 14,
      fontWeight: '800',
    },
    resendArea: {
      minHeight: 52,
      justifyContent: 'center',
    },
    resendText: {
      color: theme.colors.textMuted,
      fontSize: 14,
      textAlign: 'center',
    },
    notice: {
      color: theme.colors.success,
      fontSize: 14,
      fontWeight: '700',
      textAlign: 'center',
    },
    footer: {
      gap: theme.spacing.s,
    },
  });
