import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { PropsWithChildren } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import type { RootStackParamList } from '../navigation/types';

const cyan = '#08BEE4';
const text = '#12202A';
const muted = '#9AA5AC';
const line = '#DDE5E9';

type AuthScaffoldProps = PropsWithChildren<{
  footer?: React.ReactNode;
  navTitle?: string;
  progress?: number;
  showClose?: boolean;
  showBack?: boolean;
  scroll?: boolean;
  contentStyle?: ViewStyle;
}>;

export function AuthScaffold({
  children,
  footer,
  navTitle,
  progress,
  showBack = true,
  showClose = true,
  scroll = true,
  contentStyle,
}: AuthScaffoldProps) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { t } = useTranslation();

  const body = scroll ? (
    <ScrollView
      contentContainerStyle={[styles.content, contentStyle]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.content, styles.flexContent, contentStyle]}>{children}</View>
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}>
        {navTitle ? (
          <View style={styles.nav}>
            <Pressable
              accessibilityRole="button"
              hitSlop={10}
              onPress={() => navigation.goBack()}
              style={styles.navSide}>
              {showBack ? <Text style={styles.navIcon}>‹</Text> : null}
            </Pressable>
            <Text style={styles.navTitle}>{navTitle}</Text>
            <Pressable
              accessibilityLabel={t('figma.close')}
              accessibilityRole="button"
              hitSlop={10}
              onPress={() => navigation.navigate('Login')}
              style={styles.navSide}>
              {showClose ? <Text style={styles.closeIcon}>×</Text> : null}
            </Pressable>
          </View>
        ) : null}
        {progress !== undefined ? (
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
        ) : null}
        {body}
        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type FieldProps = TextInputProps & {
  error?: string;
  right?: React.ReactNode;
};

export function FigmaField({ error, right, style, ...props }: FieldProps) {
  return (
    <View style={styles.fieldWrap}>
      <View style={[styles.fieldShell, error && styles.fieldError]}>
        <TextInput
          placeholderTextColor={muted}
          selectionColor={cyan}
          style={[styles.field, style]}
          {...props}
        />
        {right ? <View style={styles.fieldRight}>{right}</View> : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

export function PrimaryAction({
  disabled,
  onPress,
  title,
}: {
  disabled?: boolean;
  onPress: () => void;
  title: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
      ]}>
      <Text style={styles.primaryButtonText}>{title}</Text>
    </Pressable>
  );
}

export function SecondaryAction({
  onPress,
  title,
}: {
  onPress: () => void;
  title: string;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.secondaryButton}>
      <Text style={styles.secondaryButtonText}>{title}</Text>
    </Pressable>
  );
}

export const figmaColors = {
  bg: '#F4F6F8',
  cyan,
  cyanDark: '#059ABB',
  line,
  muted,
  text,
  danger: '#F05A5A',
  green: '#20C36B',
};

export const styles = StyleSheet.create({
  safe: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  keyboard: {
    flex: 1,
  },
  nav: {
    alignItems: 'center',
    flexDirection: 'row',
    height: 44,
    paddingHorizontal: 14,
  },
  navSide: {
    alignItems: 'center',
    height: 36,
    justifyContent: 'center',
    width: 36,
  },
  navIcon: {
    color: text,
    fontSize: 28,
    lineHeight: 31,
  },
  closeIcon: {
    color: text,
    fontSize: 23,
    lineHeight: 26,
  },
  navTitle: {
    color: text,
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  progressTrack: {
    backgroundColor: line,
    height: 2,
    marginHorizontal: 20,
  },
  progressFill: {
    backgroundColor: cyan,
    height: 2,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 30,
  },
  flexContent: {
    flex: 1,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 18,
  },
  title: {
    color: text,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 22,
  },
  bodyText: {
    color: '#53626C',
    fontSize: 12,
    lineHeight: 17,
  },
  label: {
    color: text,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 6,
  },
  fieldWrap: {
    gap: 5,
  },
  fieldShell: {
    alignItems: 'center',
    backgroundColor: '#F4F4F4',
    borderColor: 'transparent',
    borderRadius: 7,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 42,
    overflow: 'hidden',
  },
  fieldError: {
    borderColor: '#F05A5A',
  },
  field: {
    color: text,
    flex: 1,
    fontSize: 13,
    minHeight: 42,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  fieldRight: {
    paddingRight: 10,
  },
  errorText: {
    color: '#F05A5A',
    fontSize: 10,
    fontWeight: '700',
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: cyan,
    borderRadius: 7,
    height: 42,
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#A7E9F4',
  },
  buttonPressed: {
    opacity: 0.78,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  secondaryButton: {
    alignItems: 'center',
    borderColor: '#CDD6DC',
    borderRadius: 7,
    borderWidth: 1,
    height: 38,
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#53626C',
    fontSize: 11,
    fontWeight: '700',
  },
});
