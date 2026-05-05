import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AppLanguage, RegistrationDraft, UserProfile } from '../types/account';

const keys = {
  draft: '@transline-account/draft',
  profile: '@transline-account/profile',
  language: '@transline-account/language',
};

const readJson = async <T,>(key: string): Promise<T | null> => {
  const value = await AsyncStorage.getItem(key);

  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    await AsyncStorage.removeItem(key);
    return null;
  }
};

const writeJson = (key: string, value: unknown) =>
  AsyncStorage.setItem(key, JSON.stringify(value));

export const accountStorage = {
  loadDraft: () => readJson<RegistrationDraft>(keys.draft),
  saveDraft: (draft: RegistrationDraft) => writeJson(keys.draft, draft),
  clearDraft: () => AsyncStorage.removeItem(keys.draft),

  loadProfile: () => readJson<UserProfile>(keys.profile),
  saveProfile: (profile: UserProfile) => writeJson(keys.profile, profile),
  clearProfile: () => AsyncStorage.removeItem(keys.profile),

  loadLanguage: () => readJson<AppLanguage>(keys.language),
  saveLanguage: (language: AppLanguage) => writeJson(keys.language, language),

  clearAccount: () =>
    Promise.all([
      AsyncStorage.removeItem(keys.draft),
      AsyncStorage.removeItem(keys.profile),
    ]).then(() => undefined),
};
