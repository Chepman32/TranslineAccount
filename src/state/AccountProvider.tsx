import React, {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import i18n from '../i18n';
import type {
  AppLanguage,
  RegistrationDraft,
  UserProfile,
} from '../types/account';
import { accountStorage } from './storage';

type AccountContextValue = {
  bootstrapped: boolean;
  draft: RegistrationDraft | null;
  profile: UserProfile | null;
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => Promise<void>;
  saveDraft: (draft: RegistrationDraft) => Promise<void>;
  clearDraft: () => Promise<void>;
  saveProfile: (profile: UserProfile) => Promise<void>;
  logout: () => Promise<void>;
};

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: PropsWithChildren) {
  const [bootstrapped, setBootstrapped] = useState(false);
  const [draft, setDraft] = useState<RegistrationDraft | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [language, setLanguageState] = useState<AppLanguage>('ru');

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      let storedLanguage: AppLanguage | null = null;
      let storedProfile: UserProfile | null = null;
      let storedDraft: RegistrationDraft | null = null;

      try {
        [storedLanguage, storedProfile, storedDraft] = await Promise.all([
          accountStorage.loadLanguage(),
          accountStorage.loadProfile(),
          accountStorage.loadDraft(),
        ]);
      } catch {
        storedLanguage = null;
        storedProfile = null;
        storedDraft = null;
      }

      if (!mounted) {
        return;
      }

      const nextLanguage = storedLanguage === 'en' ? 'en' : 'ru';

      await i18n.changeLanguage(nextLanguage);
      setLanguageState(nextLanguage);
      setProfile(storedProfile);
      setDraft(storedProfile ? null : storedDraft);
      setBootstrapped(true);
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const setLanguage = useCallback(async (nextLanguage: AppLanguage) => {
    setLanguageState(nextLanguage);
    await Promise.all([
      i18n.changeLanguage(nextLanguage),
      accountStorage.saveLanguage(nextLanguage),
    ]);
  }, []);

  const saveDraft = useCallback(async (nextDraft: RegistrationDraft) => {
    setDraft(nextDraft);
    await accountStorage.saveDraft(nextDraft);
  }, []);

  const clearDraft = useCallback(async () => {
    setDraft(null);
    await accountStorage.clearDraft();
  }, []);

  const saveProfile = useCallback(async (nextProfile: UserProfile) => {
    setProfile(nextProfile);
    setDraft(null);
    await Promise.all([
      accountStorage.saveProfile(nextProfile),
      accountStorage.clearDraft(),
    ]);
  }, []);

  const logout = useCallback(async () => {
    setProfile(null);
    setDraft(null);
    await accountStorage.clearAccount();
  }, []);

  const value = useMemo(
    () => ({
      bootstrapped,
      draft,
      profile,
      language,
      setLanguage,
      saveDraft,
      clearDraft,
      saveProfile,
      logout,
    }),
    [
      bootstrapped,
      draft,
      profile,
      language,
      setLanguage,
      saveDraft,
      clearDraft,
      saveProfile,
      logout,
    ],
  );

  return (
    <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
  );
}

export const useAccount = () => {
  const value = useContext(AccountContext);

  if (!value) {
    throw new Error('useAccount must be used inside AccountProvider');
  }

  return value;
};
