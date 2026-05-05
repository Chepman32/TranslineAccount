import { createAsyncStorage } from '@react-native-async-storage/async-storage';

import type { AppLanguage, RegistrationDraft, UserProfile } from '../types/account';

type Storage = {
  getItem: (key: string) => Promise<string | null>;
  removeItem: (key: string) => Promise<void>;
  setItem: (key: string, value: string) => Promise<void>;
};

const keys = {
  draft: '@transline-account/draft',
  profile: '@transline-account/profile',
  language: '@transline-account/language',
};

const nativeStorage = createAsyncStorage('transline-account');
const memoryFallback = new Map<string, string>();
let nativeStorageUnavailable = false;

const memoryStorage: Storage = {
  getItem: async key => memoryFallback.get(key) ?? null,
  removeItem: async key => {
    memoryFallback.delete(key);
  },
  setItem: async (key, value) => {
    memoryFallback.set(key, value);
  },
};

const isMissingNativeStorage = (error: unknown) =>
  String(error).includes('Native module is null');

const storage: Storage = {
  getItem: key => runStorageOperation(store => store.getItem(key)),
  removeItem: key => runStorageOperation(store => store.removeItem(key)),
  setItem: (key, value) =>
    runStorageOperation(store => store.setItem(key, value)),
};

async function runStorageOperation<T>(
  operation: (store: Storage) => Promise<T>,
): Promise<T> {
  if (nativeStorageUnavailable) {
    return operation(memoryStorage);
  }

  try {
    return await operation(nativeStorage);
  } catch (error) {
    if (!isMissingNativeStorage(error)) {
      throw error;
    }

    nativeStorageUnavailable = true;
    return operation(memoryStorage);
  }
}

const readJson = async <T,>(key: string): Promise<T | null> => {
  const value = await storage.getItem(key);

  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    await storage.removeItem(key);
    return null;
  }
};

const writeJson = (key: string, value: unknown) =>
  storage.setItem(key, JSON.stringify(value));

export const accountStorage = {
  loadDraft: () => readJson<RegistrationDraft>(keys.draft),
  saveDraft: (draft: RegistrationDraft) => writeJson(keys.draft, draft),
  clearDraft: () => storage.removeItem(keys.draft),

  loadProfile: () => readJson<UserProfile>(keys.profile),
  saveProfile: (profile: UserProfile) => writeJson(keys.profile, profile),
  clearProfile: () => storage.removeItem(keys.profile),

  loadLanguage: () => readJson<AppLanguage>(keys.language),
  saveLanguage: (language: AppLanguage) => writeJson(keys.language, language),

  clearAccount: () =>
    Promise.all([
      storage.removeItem(keys.draft),
      storage.removeItem(keys.profile),
    ]).then(() => undefined),
};
