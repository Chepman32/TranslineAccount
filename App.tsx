import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import './src/i18n';
import { RootNavigator } from './src/navigation/RootNavigator';
import { AccountProvider } from './src/state/AccountProvider';

function App() {
  const dark = useColorScheme() === 'dark';
  return (
    <SafeAreaProvider>
      <AccountProvider>
        <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
        <RootNavigator />
      </AccountProvider>
    </SafeAreaProvider>
  );
}

export default App;
