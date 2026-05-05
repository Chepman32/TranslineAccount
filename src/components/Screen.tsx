import React, { PropsWithChildren, ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppTheme } from '../theme';

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
  footer?: ReactNode;
  contentStyle?: ViewStyle;
  testID?: string;
}>;

export function Screen({
  children,
  scroll = true,
  footer,
  contentStyle,
  testID,
}: ScreenProps) {
  const theme = useAppTheme();
  const styles = makeStyles(theme);

  const content = scroll ? (
    <ScrollView
      contentContainerStyle={[styles.content, contentStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      testID={testID}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.content, styles.flexContent, contentStyle]} testID={testID}>
      {children}
    </View>
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}>
        {content}
        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const makeStyles = (theme: ReturnType<typeof useAppTheme>) =>
  StyleSheet.create({
    safeArea: {
      backgroundColor: theme.colors.background,
      flex: 1,
    },
    keyboard: {
      flex: 1,
    },
    content: {
      paddingBottom: theme.spacing.xxl,
      paddingHorizontal: theme.spacing.l,
      paddingTop: theme.spacing.l,
    },
    flexContent: {
      flex: 1,
    },
    footer: {
      backgroundColor: theme.colors.background,
      borderTopColor: theme.colors.border,
      borderTopWidth: StyleSheet.hairlineWidth,
      gap: theme.spacing.s,
      padding: theme.spacing.l,
    },
  });
