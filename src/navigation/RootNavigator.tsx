import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  Theme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { enableScreens } from 'react-native-screens';
import { useTranslation } from 'react-i18next';

import { HomeScreen } from '../screens/figma/HomeScreen';
import { LoginScreen } from '../screens/figma/LoginScreen';
import { PasswordSetupScreen } from '../screens/figma/PasswordSetupScreen';
import { PinAuthScreen } from '../screens/figma/PinAuthScreen';
import { RegistrationPhoneScreen } from '../screens/figma/RegistrationPhoneScreen';
import { RegistrationSmsScreen } from '../screens/figma/RegistrationSmsScreen';
import { UserDataScreen } from '../screens/figma/UserDataScreen';
import { PhoneEntryScreen } from '../screens/PhoneEntryScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { RegistrationScreen } from '../screens/RegistrationScreen';
import { RoleSelectionScreen } from '../screens/RoleSelectionScreen';
import { SmsVerificationScreen } from '../screens/SmsVerificationScreen';
import { useAccount } from '../state/AccountProvider';
import { useAppTheme } from '../theme';
import { RootStackParamList } from './types';

enableScreens();

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { bootstrapped, draft, profile } = useAccount();
  const theme = useAppTheme();
  const navigationTheme = useMemo(() => makeNavigationTheme(theme), [theme]);

  if (!bootstrapped) {
    return <BootSplash />;
  }

  const initialRouteName = profile ? 'PinAuth' : 'Login';

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName={initialRouteName}
        screenOptions={{
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: theme.colors.background },
          headerShown: false,
        }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen
          name="RegistrationPhone"
          component={RegistrationPhoneScreen}
        />
        <Stack.Screen name="RegistrationSms" component={RegistrationSmsScreen} />
        <Stack.Screen name="UserData" component={UserDataScreen} />
        <Stack.Screen name="PasswordSetup" component={PasswordSetupScreen} />
        <Stack.Screen name="PinAuth" component={PinAuthScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="PhoneEntry" component={PhoneEntryScreen} />
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        <Stack.Screen name="SmsVerification" component={SmsVerificationScreen} />
        <Stack.Screen
          component={RegistrationScreen}
          initialParams={
            draft
              ? { phone: draft.phone, role: draft.role, mode: 'draft' }
              : undefined
          }
          name="Registration"
        />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function BootSplash() {
  const { t } = useTranslation();
  const theme = useAppTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.boot}>
      <ActivityIndicator color={theme.colors.primary} size="large" />
      <Text style={styles.bootTitle}>{t('boot.title')}</Text>
      <Text style={styles.bootSubtitle}>{t('boot.subtitle')}</Text>
    </View>
  );
}

const makeNavigationTheme = (
  theme: ReturnType<typeof useAppTheme>,
): Theme => {
  const base = theme.dark ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      ...base.colors,
      background: theme.colors.background,
      border: theme.colors.border,
      card: theme.colors.surface,
      primary: theme.colors.primary,
      text: theme.colors.text,
    },
  };
};

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    boot: {
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      flex: 1,
      gap: theme.spacing.m,
      justifyContent: 'center',
      padding: theme.spacing.xl,
    },
    bootTitle: {
      color: theme.colors.text,
      fontSize: 22,
      fontWeight: '900',
      marginTop: theme.spacing.m,
    },
    bootSubtitle: {
      color: theme.colors.textMuted,
      fontSize: 15,
      textAlign: 'center',
    },
  });
