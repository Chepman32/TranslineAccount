import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  Theme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { enableScreens } from 'react-native-screens';

import { AnimatedSplashScreen } from '../components/AnimatedSplashScreen';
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
  const [splashFinished, setSplashFinished] = useState(false);
  const navigationTheme = useMemo(() => makeNavigationTheme(theme), [theme]);
  const handleSplashFinish = useCallback(() => {
    setSplashFinished(true);
  }, []);

  const initialRouteName = profile
    ? 'Profile'
    : draft
    ? 'Registration'
    : 'PhoneEntry';

  return (
    <View style={styles.root}>
      {bootstrapped ? (
        <NavigationContainer theme={navigationTheme}>
          <Stack.Navigator
            initialRouteName={initialRouteName}
            screenOptions={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: theme.colors.background },
              headerShown: false,
            }}>
            <Stack.Screen name="PhoneEntry" component={PhoneEntryScreen} />
            <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
            <Stack.Screen
              name="SmsVerification"
              component={SmsVerificationScreen}
            />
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
      ) : null}
      {!splashFinished ? (
        <AnimatedSplashScreen
          ready={bootstrapped}
          onFinish={handleSplashFinish}
        />
      ) : null}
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

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
