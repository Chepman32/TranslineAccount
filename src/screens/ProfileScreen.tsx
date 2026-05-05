import { CommonActions } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useMemo } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { AppButton } from '../components/AppButton';
import { AppHeader } from '../components/AppHeader';
import { Screen } from '../components/Screen';
import { SectionTitle } from '../components/SectionTitle';
import { RootStackParamList } from '../navigation/types';
import { useAccount } from '../state/AccountProvider';
import { useAppTheme } from '../theme';
import {
  citizenshipLabelKey,
  driverCategoryLabelKey,
  formatDate,
  maskPhoneForDisplay,
  roleLabelKey,
} from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export function ProfileScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { bootstrapped, logout, profile } = useAccount();
  const theme = useAppTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  useEffect(() => {
    if (bootstrapped && !profile) {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'PhoneEntry' }],
        }),
      );
    }
  }, [bootstrapped, navigation, profile]);

  if (!profile) {
    return null;
  }

  const confirmLogout = () => {
    Alert.alert(t('common.logout'), t('profile.logoutConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('common.logout'),
        style: 'destructive',
        onPress: async () => {
          await logout();
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'PhoneEntry' }],
            }),
          );
        },
      },
    ]);
  };

  const editProfile = () => {
    navigation.navigate('Registration', {
      phone: profile.phone,
      role: profile.role,
      mode: 'edit',
    });
  };

  return (
    <Screen
      footer={
        <View style={styles.footer}>
          <AppButton onPress={editProfile} title={t('common.edit')} />
          <AppButton
            onPress={confirmLogout}
            title={t('common.logout')}
            variant="danger"
          />
        </View>
      }>
      <AppHeader
        canGoBack={false}
        subtitle={t('profile.subtitle')}
        title={t('profile.title')}
      />

      <View style={styles.summary}>
        <View style={styles.summaryMark}>
          <Text style={styles.summaryMarkText}>TA</Text>
        </View>
        <View style={styles.summaryCopy}>
          <Text style={styles.name}>{profile.fullName}</Text>
          <Text style={styles.role}>{t(roleLabelKey(profile.role))}</Text>
        </View>
      </View>

      <View style={styles.sections}>
        <InfoSection title={t('profile.account')}>
          <InfoRow label={t('registration.fields.phone')} value={maskPhoneForDisplay(profile.phone)} />
          <InfoRow label={t('roles.title')} value={t(roleLabelKey(profile.role))} />
          <InfoRow
            label={t('profile.createdAt')}
            value={formatDate(profile.completedAt.slice(0, 10))}
          />
        </InfoSection>

        <InfoSection title={t('profile.personal')}>
          <InfoRow label={t('registration.fields.fullName')} value={profile.fullName} />
          <InfoRow label={t('registration.fields.birthDate')} value={formatDate(profile.birthDate)} />
          <InfoRow
            label={t('registration.fields.citizenship')}
            value={t(citizenshipLabelKey(profile.citizenship))}
          />
          <InfoRow label={t('registration.fields.iin')} value={profile.iin} />
        </InfoSection>

        <InfoSection title={t('profile.document')}>
          <InfoRow label={t('registration.fields.idNumber')} value={profile.idNumber} />
          <InfoRow label={t('registration.fields.idIssueDate')} value={formatDate(profile.idIssueDate)} />
          <InfoRow label={t('registration.fields.idIssuer')} value={profile.idIssuer} />
        </InfoSection>

        {profile.role === 'carrier' ? (
          <InfoSection title={t('profile.driver')}>
            <InfoRow
              label={t('registration.fields.driverLicenseNumber')}
              value={profile.driverLicenseNumber}
            />
            <InfoRow
              label={t('registration.fields.driverCategory')}
              value={t(driverCategoryLabelKey(profile.driverCategory))}
            />
            <InfoRow
              label={t('registration.fields.driverIssueDate')}
              value={formatDate(profile.driverIssueDate)}
            />
          </InfoSection>
        ) : null}
      </View>
    </Screen>
  );
}

function InfoSection({
  children,
  title,
}: React.PropsWithChildren<{ title: string }>) {
  const theme = useAppTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.section}>
      <SectionTitle title={title} />
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || t('common.notSet')}</Text>
    </View>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    summary: {
      alignItems: 'center',
      backgroundColor: theme.colors.surfaceMuted,
      borderRadius: theme.radius.l,
      flexDirection: 'row',
      gap: theme.spacing.m,
      marginBottom: theme.spacing.l,
      padding: theme.spacing.l,
    },
    summaryMark: {
      alignItems: 'center',
      backgroundColor: theme.colors.primary,
      borderRadius: 28,
      height: 56,
      justifyContent: 'center',
      width: 56,
    },
    summaryMarkText: {
      color: theme.colors.onPrimary,
      fontSize: 18,
      fontWeight: '900',
    },
    summaryCopy: {
      flex: 1,
      gap: theme.spacing.xs,
    },
    name: {
      color: theme.colors.text,
      fontSize: 21,
      fontWeight: '900',
      lineHeight: 27,
    },
    role: {
      color: theme.colors.primaryPressed,
      fontSize: 14,
      fontWeight: '800',
    },
    sections: {
      gap: theme.spacing.l,
    },
    section: {
      gap: theme.spacing.m,
    },
    sectionBody: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.l,
      borderWidth: StyleSheet.hairlineWidth,
      overflow: 'hidden',
    },
    infoRow: {
      borderBottomColor: theme.colors.border,
      borderBottomWidth: StyleSheet.hairlineWidth,
      gap: theme.spacing.xs,
      paddingHorizontal: theme.spacing.l,
      paddingVertical: theme.spacing.m,
    },
    infoLabel: {
      color: theme.colors.textMuted,
      fontSize: 12,
      fontWeight: '800',
      textTransform: 'uppercase',
    },
    infoValue: {
      color: theme.colors.text,
      fontSize: 16,
      lineHeight: 22,
    },
    footer: {
      gap: theme.spacing.s,
    },
  });
