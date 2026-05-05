/* eslint-env jest */

jest.mock('@react-native-async-storage/async-storage', () => {
  const store = new Map();
  const AsyncStorage = {
    getItem: jest.fn(key => Promise.resolve(store.get(key) ?? null)),
    setItem: jest.fn((key, value) => {
      store.set(key, value);
      return Promise.resolve();
    }),
    removeItem: jest.fn(key => {
      store.delete(key);
      return Promise.resolve();
    }),
    clear: jest.fn(() => {
      store.clear();
      return Promise.resolve();
    }),
  };

  return {
    __esModule: true,
    createAsyncStorage: jest.fn(() => AsyncStorage),
    default: AsyncStorage,
    ...AsyncStorage,
  };
});

jest.mock('@react-native-community/datetimepicker', () => 'DateTimePicker');

jest.mock('@react-native-picker/picker', () => {
  const React = require('react');
  const { View } = require('react-native');

  const Picker = ({ children }) => React.createElement(View, null, children);
  Picker.Item = ({ label }) => React.createElement(View, { label });

  return { Picker };
});

jest.mock('react-native-screens', () => {
  const { View } = require('react-native');

  return {
    enableScreens: jest.fn(),
    Screen: View,
    ScreenContainer: View,
    ScreenStack: View,
    ScreenStackHeaderConfig: View,
    ScreenStackHeaderSubview: View,
    ScreenStackItem: View,
    ScreenStackView: View,
    FullWindowOverlay: View,
    shouldUseActivityState: true,
    useTransitionProgress: () => ({
      progress: {
        interpolate: jest.fn(),
      },
    }),
  };
});
