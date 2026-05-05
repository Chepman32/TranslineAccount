import { CommonActions } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import type { RootStackParamList } from '../../navigation/types';
import { figmaColors } from '../../components/FigmaAuth';
import { useAccount } from '../../state/AccountProvider';

type Props = NativeStackScreenProps<RootStackParamList, 'PinAuth'>;

const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'exit', '0', 'delete'];

export function PinAuthScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const { logout } = useAccount();
  const [pin, setPin] = useState('');

  const dots = useMemo(
    () => Array.from({ length: 4 }, (_, index) => index < pin.length),
    [pin],
  );

  const leave = async () => {
    await logout();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      }),
    );
  };

  const pressKey = (key: string) => {
    if (key === 'exit') {
      leave();
      return;
    }

    if (key === 'delete') {
      setPin(value => value.slice(0, -1));
      return;
    }

    setPin(value => {
      const next = `${value}${key}`.slice(0, 4);

      if (next.length === 4) {
        setTimeout(() => {
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'Home' }],
            }),
          );
        }, 120);
      }

      return next;
    });
  };

  return (
    <View style={local.safe}>
      <View style={local.content}>
        <Text style={local.title}>{t('figma.pinTitle')}</Text>
        <View style={local.dots}>
          {dots.map((filled, index) => (
            <View key={index} style={[local.dot, filled && local.dotFilled]} />
          ))}
        </View>
      </View>

      <View style={local.keypad}>
        {keys.map(key => (
          <Pressable
            accessibilityRole="button"
            key={key}
            onPress={() => pressKey(key)}
            style={({ pressed }) => [local.key, pressed && local.keyPressed]}>
            <Text style={key.length === 1 ? local.keyText : local.keyMeta}>
              {key === 'exit'
                ? t('figma.exit')
                : key === 'delete'
                ? 'del'
                : key}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={local.footer}>
        <Pressable style={local.forgotButton}>
          <Text style={local.forgotText}>{t('figma.forgotPin')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const local = StyleSheet.create({
  safe: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  content: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingTop: 80,
  },
  title: {
    color: figmaColors.text,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 56,
  },
  dots: {
    flexDirection: 'row',
    gap: 14,
  },
  dot: {
    backgroundColor: '#D7DEE2',
    borderRadius: 5,
    height: 10,
    width: 10,
  },
  dotFilled: {
    backgroundColor: figmaColors.cyan,
  },
  keypad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 36,
  },
  key: {
    alignItems: 'center',
    height: 54,
    justifyContent: 'center',
    width: '33.333%',
  },
  keyPressed: {
    opacity: 0.45,
  },
  keyText: {
    color: figmaColors.text,
    fontSize: 22,
    fontWeight: '500',
  },
  keyMeta: {
    color: figmaColors.text,
    fontSize: 10,
    fontWeight: '700',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 26,
    paddingTop: 16,
  },
  forgotButton: {
    alignItems: 'center',
    borderColor: '#D9E1E6',
    borderRadius: 8,
    borderWidth: 1,
    height: 42,
    justifyContent: 'center',
  },
  forgotText: {
    color: '#53626C',
    fontSize: 11,
    fontWeight: '800',
  },
});
