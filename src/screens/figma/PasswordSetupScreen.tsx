import { CommonActions } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import {
  AuthScaffold,
  FigmaField,
  figmaColors,
  PrimaryAction,
  styles as shared,
} from '../../components/FigmaAuth';
import type { RootStackParamList } from '../../navigation/types';
import { useAccount } from '../../state/AccountProvider';

type Props = NativeStackScreenProps<RootStackParamList, 'PasswordSetup'>;

export function PasswordSetupScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const { saveProfile } = useAccount();
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [hidden, setHidden] = useState(true);

  const rules = useMemo(
    () => [
      { label: t('figma.ruleLength'), passed: password.length >= 8 },
      { label: t('figma.ruleUpper'), passed: /[A-ZА-Я]/.test(password) },
      { label: t('figma.ruleLower'), passed: /[a-zа-я]/.test(password) },
      { label: t('figma.ruleDigit'), passed: /\d/.test(password) },
      { label: t('figma.ruleSpecial'), passed: /[^A-Za-zА-Яа-я0-9]/.test(password) },
    ],
    [password, t],
  );

  const valid = rules.every(rule => rule.passed) && password === repeat;

  const finish = async () => {
    if (!valid) {
      return;
    }

    const { userData, phone } = route.params;

    await saveProfile({
      fullName: `${userData.lastName} ${userData.firstName}`,
      birthDate: '1990-01-01',
      citizenship: 'kazakhstan',
      phone,
      iin: '930506300798',
      idNumber: '000000000',
      idIssueDate: '2024-01-01',
      idIssuer: userData.companyName,
      driverLicenseNumber: '',
      driverCategory: '',
      driverIssueDate: '',
      role: 'customer',
      completedAt: new Date().toISOString(),
    });

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      }),
    );
  };

  return (
    <AuthScaffold
      footer={<PrimaryAction disabled={!valid} onPress={finish} title={t('common.done')} />}
      navTitle={t('figma.navRegistration')}
      progress={1}>
      <View style={local.copy}>
        <Text style={shared.title}>{t('figma.passwordTitle')}</Text>
        <Text style={shared.bodyText}>{t('figma.passwordBody')}</Text>
      </View>

      <View style={local.form}>
        <View>
          <Text style={shared.label}>{t('figma.password')}</Text>
          <FigmaField
            onChangeText={setPassword}
            placeholder={t('figma.password')}
            right={
              <Pressable onPress={() => setHidden(value => !value)}>
                <Text style={local.eye}>eye</Text>
              </Pressable>
            }
            secureTextEntry={hidden}
            value={password}
          />
        </View>
        <View>
          <Text style={shared.label}>{t('figma.repeatPassword')}</Text>
          <FigmaField
            error={repeat && repeat !== password ? t('validation.required', { field: t('figma.repeatPassword') }) : undefined}
            onChangeText={setRepeat}
            placeholder={t('figma.repeatPassword')}
            right={<Text style={local.eye}>eye</Text>}
            secureTextEntry={hidden}
            value={repeat}
          />
        </View>
      </View>

      <Text style={local.requirementsTitle}>{t('figma.requirements')}</Text>
      <View style={local.rules}>
        {rules.map(rule => (
          <View key={rule.label} style={local.rule}>
            <View style={[local.ruleDot, rule.passed && local.ruleDotPassed]} />
            <Text style={local.ruleText}>{rule.label}</Text>
          </View>
        ))}
      </View>
    </AuthScaffold>
  );
}

const local = StyleSheet.create({
  copy: {
    gap: 8,
    marginBottom: 18,
  },
  form: {
    gap: 12,
  },
  eye: {
    color: '#8997A0',
    fontSize: 10,
    fontWeight: '800',
  },
  requirementsTitle: {
    color: figmaColors.text,
    fontSize: 11,
    fontWeight: '800',
    marginTop: 20,
    marginBottom: 8,
  },
  rules: {
    gap: 7,
  },
  rule: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  ruleDot: {
    backgroundColor: '#D1D9DE',
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  ruleDotPassed: {
    backgroundColor: figmaColors.green,
  },
  ruleText: {
    color: '#53626C',
    fontSize: 10,
  },
});
