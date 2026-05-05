import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAccount } from '../state/AccountProvider';
import type { AppLanguage } from '../types/account';
import { useAppTheme } from '../theme';

const languages: AppLanguage[] = ['ru', 'en'];

export function LanguageToggle() {
  const { language, setLanguage } = useAccount();
  const theme = useAppTheme();
  const styles = makeStyles(theme);

  return (
    <View accessibilityLabel="Language switcher" style={styles.container}>
      {languages.map(item => {
        const active = item === language;

        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            key={item}
            onPress={() => setLanguage(item)}
            style={[styles.option, active && styles.activeOption]}>
            <Text style={[styles.text, active && styles.activeText]}>
              {item.toUpperCase()}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      backgroundColor: theme.colors.surfaceMuted,
      borderRadius: 999,
      flexDirection: 'row',
      padding: 3,
    },
    option: {
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 6,
    },
    activeOption: {
      backgroundColor: theme.colors.primary,
    },
    text: {
      color: theme.colors.textMuted,
      fontSize: 12,
      fontWeight: '800',
    },
    activeText: {
      color: theme.colors.onPrimary,
    },
  });
