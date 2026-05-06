import { zodResolver } from '@hookform/resolvers/zod';
import { CommonActions } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useState } from 'react';
import { Controller, Resolver, useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { AppButton } from '../components/AppButton';
import { AppHeader } from '../components/AppHeader';
import { DateField } from '../components/DateField';
import { PickerField } from '../components/PickerField';
import { Screen } from '../components/Screen';
import { SectionTitle } from '../components/SectionTitle';
import { TextField } from '../components/TextField';
import { RootStackParamList } from '../navigation/types';
import { useAccount } from '../state/AccountProvider';
import { useAppTheme } from '../theme';
import {
  Citizenship,
  createEmptyRegistrationValues,
  DriverCategory,
  RegistrationFormValues,
} from '../types/account';
import { maskPhoneForDisplay } from '../utils/format';
import { makeRegistrationSchema } from './registrationSchema';

type Props = NativeStackScreenProps<RootStackParamList, 'Registration'>;

const citizenships: Citizenship[] = [
  'kazakhstan',
  'russia',
  'uzbekistan',
  'kyrgyzstan',
  'other',
];

const driverCategories: DriverCategory[] = ['B', 'C', 'D', 'CE', 'DE'];

export function RegistrationScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const { draft, profile, saveDraft, saveProfile } = useAccount();
  const theme = useAppTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [notice, setNotice] = useState('');
  const { phone, role, mode = 'new' } = route.params;
  const isEditing = mode === 'edit';
  const today = useMemo(() => new Date(), []);
  const schema = useMemo(() => makeRegistrationSchema(t, role), [role, t]);

  const defaultValues = useMemo<RegistrationFormValues>(() => {
    const source =
      mode === 'edit' && profile
        ? profile
        : draft?.phone === phone && draft.role === role
        ? draft.values
        : createEmptyRegistrationValues(phone);

    return {
      ...createEmptyRegistrationValues(phone),
      ...source,
      phone,
    };
  }, [draft, mode, phone, profile, role]);

  const {
    control,
    formState: { errors, isSubmitting },
    getValues,
    handleSubmit,
    reset,
    watch,
  } = useForm<RegistrationFormValues>({
    defaultValues,
    mode: 'onChange',
    resolver: zodResolver(schema) as Resolver<RegistrationFormValues>,
  });

  const watchedValues = watch();
  const canSubmit = schema.safeParse(watchedValues).success;

  useEffect(() => {
    reset(defaultValues);

    if (mode === 'draft') {
      setNotice(t('registration.restoredDraft'));
    }
  }, [defaultValues, mode, reset, t]);

  useEffect(() => {
    if (!notice) {
      return;
    }

    const id = setTimeout(() => setNotice(''), 2800);

    return () => clearTimeout(id);
  }, [notice]);

  const citizenshipOptions = useMemo(
    () =>
      citizenships.map(value => ({
        value,
        label: t(`citizenships.${value}`),
      })),
    [t],
  );

  const driverCategoryOptions = useMemo(
    () =>
      driverCategories.map(value => ({
        value,
        label: t(`driverCategories.${value}`),
      })),
    [t],
  );

  const saveCurrentDraft = async () => {
    const values = { ...getValues(), phone };

    await saveDraft({
      phone,
      role,
      values,
      updatedAt: new Date().toISOString(),
    });
    setNotice(t('registration.draftSaved'));
  };

  const finish = handleSubmit(
    async values => {
      await saveProfile({
        ...values,
        phone,
        role,
        completedAt:
          isEditing && profile ? profile.completedAt : new Date().toISOString(),
      });

      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Profile' }],
        }),
      );
    },
    () => setNotice(t('registration.fixErrors')),
  );

  const headerTitle = isEditing
    ? t('registration.editTitle')
    : t('registration.title');
  const headerSubtitle =
    isEditing
      ? role === 'carrier'
        ? t('registration.editSubtitleCarrier')
        : t('registration.editSubtitleCustomer')
      : role === 'carrier'
      ? t('registration.subtitleCarrier')
      : t('registration.subtitleCustomer');

  return (
    <Screen
      footer={
        <View style={styles.footer}>
          {!canSubmit ? (
            <Text style={styles.footerHint}>{t('registration.fixErrors')}</Text>
          ) : null}
          {!isEditing ? (
            <AppButton
              onPress={saveCurrentDraft}
              title={t('common.saveDraft')}
              variant="secondary"
            />
          ) : null}
          <AppButton
            loading={isSubmitting}
            onPress={finish}
            title={isEditing ? t('common.save') : t('common.finish')}
            variant={canSubmit ? 'primary' : 'secondary'}
          />
        </View>
      }>
      <AppHeader
        step={isEditing ? undefined : t('registration.step')}
        subtitle={headerSubtitle}
        title={headerTitle}
      />

      {notice ? <Text style={styles.notice}>{notice}</Text> : null}

      <View style={styles.form}>
        <SectionTitle title={t('registration.personalSection')} />

        <Controller
          control={control}
          name="fullName"
          render={({ field: { onBlur, onChange, value } }) => (
            <TextField
              autoCapitalize="words"
              autoCorrect={false}
              error={errors.fullName?.message}
              label={t('registration.fields.fullName')}
              onBlur={onBlur}
              onChangeText={onChange}
              placeholder={t('registration.placeholders.fullName')}
              value={value}
            />
          )}
        />

        <Controller
          control={control}
          name="birthDate"
          render={({ field: { onChange, value } }) => (
            <DateField
              error={errors.birthDate?.message}
              label={t('registration.fields.birthDate')}
              maximumDate={today}
              onChange={onChange}
              value={value}
            />
          )}
        />

        <Controller
          control={control}
          name="citizenship"
          render={({ field: { onChange, value } }) => (
            <PickerField
              error={errors.citizenship?.message}
              label={t('registration.fields.citizenship')}
              onChange={selected => onChange(selected as Citizenship | '')}
              options={citizenshipOptions}
              placeholder={t('common.selectPlaceholder')}
              value={value}
            />
          )}
        />

        <TextField
          editable={false}
          label={t('registration.fields.phone')}
          value={maskPhoneForDisplay(phone)}
        />

        <Controller
          control={control}
          name="iin"
          render={({ field: { onBlur, onChange, value } }) => (
            <TextField
              error={errors.iin?.message}
              keyboardType="number-pad"
              label={t('registration.fields.iin')}
              maxLength={12}
              onBlur={onBlur}
              onChangeText={next => onChange(next.replace(/\D/g, ''))}
              placeholder={t('registration.placeholders.iin')}
              value={value}
            />
          )}
        />

        <SectionTitle title={t('registration.documentSection')} />

        <Controller
          control={control}
          name="idNumber"
          render={({ field: { onBlur, onChange, value } }) => (
            <TextField
              autoCapitalize="characters"
              error={errors.idNumber?.message}
              label={t('registration.fields.idNumber')}
              onBlur={onBlur}
              onChangeText={onChange}
              placeholder={t('registration.placeholders.idNumber')}
              value={value}
            />
          )}
        />

        <Controller
          control={control}
          name="idIssueDate"
          render={({ field: { onChange, value } }) => (
            <DateField
              error={errors.idIssueDate?.message}
              label={t('registration.fields.idIssueDate')}
              maximumDate={today}
              onChange={onChange}
              value={value}
            />
          )}
        />

        <Controller
          control={control}
          name="idIssuer"
          render={({ field: { onBlur, onChange, value } }) => (
            <TextField
              autoCapitalize="sentences"
              error={errors.idIssuer?.message}
              label={t('registration.fields.idIssuer')}
              multiline
              onBlur={onBlur}
              onChangeText={onChange}
              placeholder={t('registration.placeholders.idIssuer')}
              style={styles.multiline}
              value={value}
            />
          )}
        />

        {role === 'carrier' ? (
          <>
            <SectionTitle title={t('registration.driverSection')} />

            <Controller
              control={control}
              name="driverLicenseNumber"
              render={({ field: { onBlur, onChange, value } }) => (
                <TextField
                  autoCapitalize="characters"
                  error={errors.driverLicenseNumber?.message}
                  label={t('registration.fields.driverLicenseNumber')}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  placeholder={t('registration.placeholders.driverLicenseNumber')}
                  value={value}
                />
              )}
            />

            <Controller
              control={control}
              name="driverCategory"
              render={({ field: { onChange, value } }) => (
                <PickerField
                  error={errors.driverCategory?.message}
                  label={t('registration.fields.driverCategory')}
                  onChange={selected => onChange(selected as DriverCategory | '')}
                  options={driverCategoryOptions}
                  placeholder={t('common.selectPlaceholder')}
                  value={value}
                />
              )}
            />

            <Controller
              control={control}
              name="driverIssueDate"
              render={({ field: { onChange, value } }) => (
                <DateField
                  error={errors.driverIssueDate?.message}
                  label={t('registration.fields.driverIssueDate')}
                  maximumDate={today}
                  onChange={onChange}
                  value={value}
                />
              )}
            />
          </>
        ) : null}
      </View>
    </Screen>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    form: {
      gap: theme.spacing.l,
    },
    footer: {
      gap: theme.spacing.s,
    },
    footerHint: {
      color: theme.colors.textMuted,
      fontSize: 13,
      lineHeight: 18,
      textAlign: 'center',
    },
    notice: {
      backgroundColor: theme.colors.surfaceStrong,
      borderRadius: theme.radius.m,
      color: theme.colors.primaryPressed,
      fontSize: 14,
      fontWeight: '800',
      marginBottom: theme.spacing.l,
      padding: theme.spacing.m,
      textAlign: 'center',
    },
    multiline: {
      minHeight: 88,
      textAlignVertical: 'top',
    },
  });
