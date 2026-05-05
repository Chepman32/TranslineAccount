import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaskedTextInput } from 'react-native-mask-text';
import { useTranslation } from 'react-i18next';

import {
  AuthScaffold,
  FigmaField,
  figmaColors,
  PrimaryAction,
  styles as shared,
} from '../../components/FigmaAuth';
import type { RootStackParamList } from '../../navigation/types';
import { isValidKzPhoneDigits } from '../../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const valid = isValidKzPhoneDigits(phone) && password.length >= 4 && accepted;

  const supportText = useMemo(() => t('figma.support'), [t]);

  return (
    <AuthScaffold
      footer={
        <View style={local.footerLinks}>
          <Text style={local.registerText}>
            {t('figma.noAccount')}{' '}
            <Text
              onPress={() => navigation.navigate('RegistrationPhone')}
              style={local.link}>
              {t('figma.register')}
            </Text>
          </Text>
          <Text onPress={() => navigation.navigate('RegistrationPhone')} style={local.link}>
            {t('figma.forgotPassword')}
          </Text>
          <Text style={local.support}>{supportText}</Text>
        </View>
      }
      showBack={false}
      showClose={false}>
      <View style={local.menuCircle}>
        <Text style={local.menuText}>≡</Text>
      </View>
      <Text style={local.loginTitle}>{t('figma.loginTitle')}</Text>
      <Text style={local.loginBody}>{t('figma.loginBody')}</Text>

      <View style={local.form}>
        <View>
          <Text style={shared.label}>{t('figma.phone')}</Text>
          <View style={local.phoneRow}>
            <View style={local.countryPill}>
              <Text style={local.flagText}>KZ</Text>
            </View>
            <MaskedTextInput
              keyboardType="phone-pad"
              mask="+9 (999) 999-99-99"
              onChangeText={(_masked, raw) => setPhone(raw.replace(/\D/g, ''))}
              placeholder="+7 (000) 000-00-00"
              placeholderTextColor={figmaColors.muted}
              selectionColor={figmaColors.cyan}
              style={local.phoneInput}
              value={phone}
            />
          </View>
        </View>

        <View>
          <Text style={shared.label}>{t('figma.password')}</Text>
          <FigmaField
            onChangeText={setPassword}
            placeholder={t('figma.password')}
            right={<Text style={local.eye}>eye</Text>}
            secureTextEntry
            value={password}
          />
        </View>

        <Pressable onPress={() => setAccepted(value => !value)} style={local.checkRow}>
          <View style={[local.checkBox, accepted && local.checkBoxActive]}>
            {accepted ? <Text style={local.checkMark}>✓</Text> : null}
          </View>
          <Text style={local.checkText}>{t('figma.consent')}</Text>
        </Pressable>

        <PrimaryAction
          disabled={!valid}
          onPress={() => navigation.navigate('Home')}
          title={t('figma.login')}
        />
      </View>
    </AuthScaffold>
  );
}

const local = StyleSheet.create({
  menuCircle: {
    alignItems: 'center',
    backgroundColor: figmaColors.cyan,
    borderRadius: 22,
    height: 38,
    justifyContent: 'center',
    marginBottom: 20,
    width: 38,
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 25,
  },
  loginTitle: {
    color: figmaColors.text,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 19,
  },
  loginBody: {
    color: '#53626C',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 8,
    maxWidth: 255,
  },
  form: {
    gap: 14,
    marginTop: 18,
  },
  phoneRow: {
    alignItems: 'center',
    backgroundColor: '#F4F4F4',
    borderRadius: 7,
    flexDirection: 'row',
    minHeight: 42,
  },
  countryPill: {
    alignItems: 'center',
    borderRightColor: '#DDE5E9',
    borderRightWidth: StyleSheet.hairlineWidth,
    height: 26,
    justifyContent: 'center',
    marginLeft: 10,
    paddingRight: 9,
  },
  flagText: {
    color: '#53626C',
    fontSize: 10,
    fontWeight: '800',
  },
  phoneInput: {
    color: figmaColors.text,
    flex: 1,
    fontSize: 13,
    minHeight: 42,
    paddingHorizontal: 10,
  },
  eye: {
    color: '#8997A0',
    fontSize: 10,
    fontWeight: '800',
  },
  checkRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  checkBox: {
    alignItems: 'center',
    borderColor: '#B9C5CB',
    borderRadius: 4,
    borderWidth: 1,
    height: 16,
    justifyContent: 'center',
    width: 16,
  },
  checkBoxActive: {
    backgroundColor: figmaColors.cyan,
    borderColor: figmaColors.cyan,
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
  checkText: {
    color: '#53626C',
    flex: 1,
    fontSize: 10,
    lineHeight: 14,
  },
  footerLinks: {
    alignItems: 'center',
    gap: 13,
  },
  registerText: {
    color: '#53626C',
    fontSize: 11,
  },
  link: {
    color: figmaColors.cyanDark,
    fontSize: 11,
    fontWeight: '800',
  },
  support: {
    color: figmaColors.text,
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
});
