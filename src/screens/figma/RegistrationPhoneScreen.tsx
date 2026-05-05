import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaskedTextInput } from 'react-native-mask-text';
import { useTranslation } from 'react-i18next';

import {
  AuthScaffold,
  figmaColors,
  PrimaryAction,
  styles,
} from '../../components/FigmaAuth';
import type { RootStackParamList } from '../../navigation/types';
import { isValidKzPhoneDigits, toE164Phone } from '../../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'RegistrationPhone'>;

export function RegistrationPhoneScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [phone, setPhone] = useState('');
  const valid = isValidKzPhoneDigits(phone);

  return (
    <AuthScaffold
      footer={
        <PrimaryAction
          disabled={!valid}
          onPress={() =>
            navigation.navigate('RegistrationSms', {
              phone: toE164Phone(phone),
            })
          }
          title={t('figma.sendCode')}
        />
      }
      navTitle={t('figma.navRegistration')}
      progress={0.25}>
      <View style={local.copy}>
        <Text style={styles.title}>{t('figma.phoneTitle')}</Text>
        <Text style={styles.bodyText}>{t('figma.phoneBody')}</Text>
      </View>
      <Text style={styles.label}>{t('figma.phone')}</Text>
      <View style={styles.fieldShell}>
        <MaskedTextInput
          keyboardType="phone-pad"
          mask="+9 (999) 999-99-99"
          onChangeText={(_masked, raw) => setPhone(raw.replace(/\D/g, ''))}
          placeholder="+7 (000) 000-00-00"
          placeholderTextColor={figmaColors.muted}
          selectionColor={figmaColors.cyan}
          style={styles.field}
          value={phone}
        />
      </View>
    </AuthScaffold>
  );
}

const local = StyleSheet.create({
  copy: {
    gap: 10,
    marginBottom: 20,
  },
});
