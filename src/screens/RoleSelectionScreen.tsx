import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { AppButton } from '../components/AppButton';
import { AppHeader } from '../components/AppHeader';
import { Screen } from '../components/Screen';
import { RootStackParamList } from '../navigation/types';
import { useAppTheme } from '../theme';
import type { Role } from '../types/account';
import { maskPhoneForDisplay } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'RoleSelection'>;

const roles: Role[] = ['customer', 'carrier'];

export function RoleSelectionScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [role, setRole] = useState<Role>('customer');

  return (
    <Screen
      footer={
        <AppButton
          onPress={() =>
            navigation.navigate('SmsVerification', {
              phone: route.params.phone,
              role,
            })
          }
          title={t('common.next')}
        />
      }>
      <AppHeader
        step={t('roles.step')}
        subtitle={t('roles.subtitle')}
        title={t('roles.title')}
      />

      <View style={styles.phoneStrip}>
        <Text style={styles.phoneLabel}>{t('phone.label')}</Text>
        <Text style={styles.phoneValue}>
          {maskPhoneForDisplay(route.params.phone)}
        </Text>
      </View>

      <View style={styles.cards}>
        {roles.map(item => {
          const active = item === role;

          return (
            <Pressable
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              key={item}
              onPress={() => setRole(item)}
              style={[styles.card, active && styles.activeCard]}>
              <View style={[styles.icon, active && styles.activeIcon]}>
                <Text style={[styles.iconText, active && styles.activeIconText]}>
                  {item === 'customer' ? 'C' : 'T'}
                </Text>
              </View>
              <View style={styles.cardCopy}>
                <Text style={styles.cardTitle}>
                  {t(`roles.${item}.title`)}
                </Text>
                <Text style={styles.cardText}>
                  {t(`roles.${item}.description`)}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    phoneStrip: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.l,
      borderWidth: StyleSheet.hairlineWidth,
      gap: theme.spacing.xs,
      marginBottom: theme.spacing.l,
      padding: theme.spacing.l,
    },
    phoneLabel: {
      color: theme.colors.textMuted,
      fontSize: 13,
      fontWeight: '800',
    },
    phoneValue: {
      color: theme.colors.text,
      fontSize: 20,
      fontWeight: '900',
    },
    cards: {
      gap: theme.spacing.m,
    },
    card: {
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.l,
      borderWidth: 1,
      flexDirection: 'row',
      gap: theme.spacing.m,
      padding: theme.spacing.l,
    },
    activeCard: {
      backgroundColor: theme.colors.surfaceMuted,
      borderColor: theme.colors.primary,
      borderWidth: 2,
    },
    icon: {
      alignItems: 'center',
      backgroundColor: theme.colors.surfaceMuted,
      borderRadius: 22,
      height: 44,
      justifyContent: 'center',
      width: 44,
    },
    activeIcon: {
      backgroundColor: theme.colors.primary,
    },
    iconText: {
      color: theme.colors.primaryPressed,
      fontSize: 16,
      fontWeight: '900',
    },
    activeIconText: {
      color: theme.colors.onPrimary,
    },
    cardCopy: {
      flex: 1,
      gap: theme.spacing.xs,
    },
    cardTitle: {
      color: theme.colors.text,
      fontSize: 18,
      fontWeight: '900',
    },
    cardText: {
      color: theme.colors.textMuted,
      fontSize: 14,
      lineHeight: 20,
    },
  });
