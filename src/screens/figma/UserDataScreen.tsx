import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import {
  AuthScaffold,
  FigmaField,
  PrimaryAction,
  styles as shared,
} from '../../components/FigmaAuth';
import type { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'UserData'>;

export function UserDataScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const [companyName, setCompanyName] = useState('');
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const valid =
    companyName.trim().length > 1 &&
    lastName.trim().length > 1 &&
    firstName.trim().length > 1 &&
    /\S+@\S+\.\S+/.test(email);

  return (
    <AuthScaffold
      footer={
        <PrimaryAction
          disabled={!valid}
          onPress={() =>
            navigation.navigate('PasswordSetup', {
              phone: route.params.phone,
              userData: { companyName, lastName, firstName, email },
            })
          }
          title={t('figma.continue')}
        />
      }
      navTitle={t('figma.navRegistration')}
      progress={0.75}>
      <Text style={[shared.title, local.title]}>{t('figma.userDataTitle')}</Text>
      <View style={local.form}>
        <View>
          <Text style={shared.label}>{t('figma.companyName')}</Text>
          <FigmaField
            autoCapitalize="sentences"
            onChangeText={setCompanyName}
            placeholder={t('figma.companyName').replace('*', '')}
            value={companyName}
          />
        </View>
        <View>
          <Text style={shared.label}>{t('figma.lastName')}</Text>
          <FigmaField
            autoCapitalize="words"
            onChangeText={setLastName}
            placeholder={t('figma.lastName').replace('*', '')}
            value={lastName}
          />
        </View>
        <View>
          <Text style={shared.label}>{t('figma.firstName')}</Text>
          <FigmaField
            autoCapitalize="words"
            onChangeText={setFirstName}
            placeholder={t('figma.firstName').replace('*', '')}
            value={firstName}
          />
        </View>
        <View>
          <Text style={shared.label}>{t('figma.email')}</Text>
          <FigmaField
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="mail@example.com"
            value={email}
          />
        </View>
      </View>
    </AuthScaffold>
  );
}

const local = StyleSheet.create({
  title: {
    marginBottom: 18,
  },
  form: {
    gap: 12,
  },
});
