import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import {
  AuthScaffold,
  figmaColors,
  SecondaryAction,
  styles as shared,
} from '../../components/FigmaAuth';
import type { RootStackParamList } from '../../navigation/types';
import { maskPhoneForDisplay } from '../../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'RegistrationSms'>;

export function RegistrationSmsScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const submit = () => {
    if (code === '5219') {
      setError(false);
      navigation.navigate('UserData', { phone: route.params.phone });
      return;
    }

    setError(true);
  };

  return (
    <AuthScaffold
      footer={
        <SecondaryAction
          onPress={() => {
            setCode('');
            setError(false);
          }}
          title={t('figma.codeAgain')}
        />
      }
      navTitle={t('figma.navRegistration')}
      progress={0.5}>
      <View style={local.copy}>
        <Text style={shared.title}>{t('figma.phoneTitle')}</Text>
        <Text style={shared.bodyText}>
          {t('figma.codeSent', { phone: maskPhoneForDisplay(route.params.phone) })}
        </Text>
      </View>

      <Pressable onPress={submit} style={local.cells}>
        {Array.from({ length: 4 }, (_, index) => (
          <View
            key={index}
            style={[local.cell, error && local.cellError, code[index] && local.cellFilled]}>
            <Text style={local.cellText}>{code[index] ?? ''}</Text>
          </View>
        ))}
      </Pressable>
      {error ? <Text style={local.error}>{t('figma.wrongCode')}</Text> : null}

      <TextInput
        autoFocus
        keyboardType="number-pad"
        maxLength={4}
        onChangeText={value => {
          setCode(value.replace(/\D/g, '').slice(0, 4));
          setError(false);
        }}
        onSubmitEditing={submit}
        style={local.hidden}
        value={code}
      />
    </AuthScaffold>
  );
}

const local = StyleSheet.create({
  copy: {
    gap: 10,
    marginBottom: 22,
  },
  cells: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8,
  },
  cell: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#D6E0E5',
    borderRadius: 11,
    borderWidth: 1,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  cellFilled: {
    borderColor: figmaColors.cyan,
  },
  cellError: {
    borderColor: figmaColors.danger,
  },
  cellText: {
    color: figmaColors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  error: {
    color: figmaColors.danger,
    fontSize: 10,
    fontWeight: '800',
  },
  hidden: {
    height: 1,
    opacity: 0,
    width: 1,
  },
});
