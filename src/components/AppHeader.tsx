import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { useAppTheme } from '../theme';
import { RootStackParamList } from '../navigation/types';
import { LanguageToggle } from './LanguageToggle';

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  step?: string;
  canGoBack?: boolean;
  onBack?: () => void;
};

export function AppHeader({
  title,
  subtitle,
  step,
  canGoBack = true,
  onBack,
}: AppHeaderProps) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const theme = useAppTheme();
  const styles = makeStyles(theme);
  const showBack = canGoBack && navigation.canGoBack();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        {showBack ? (
          <Pressable
            accessibilityRole="button"
            onPress={onBack ?? (() => navigation.goBack())}
            style={styles.backButton}>
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>
        ) : (
          <View style={styles.backSpacer} />
        )}
        <LanguageToggle />
      </View>

      {step ? <Text style={styles.step}>{step}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    container: {
      gap: theme.spacing.s,
      marginBottom: theme.spacing.xl,
    },
    topRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      minHeight: 40,
    },
    backButton: {
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: 20,
      borderWidth: StyleSheet.hairlineWidth,
      height: 40,
      justifyContent: 'center',
      width: 40,
    },
    backSpacer: {
      height: 40,
      width: 40,
    },
    backIcon: {
      color: theme.colors.text,
      fontSize: 34,
      lineHeight: 36,
      marginTop: -3,
    },
    step: {
      color: theme.colors.primaryPressed,
      fontSize: 13,
      fontWeight: '800',
      letterSpacing: 0,
      textTransform: 'uppercase',
    },
    title: {
      color: theme.colors.text,
      fontSize: 34,
      fontWeight: '800',
      letterSpacing: 0,
      lineHeight: 40,
    },
    subtitle: {
      color: theme.colors.textMuted,
      fontSize: 16,
      lineHeight: 23,
    },
  });
