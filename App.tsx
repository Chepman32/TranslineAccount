import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import './src/i18n';
import { RootNavigator } from './src/navigation/RootNavigator';
import { AccountProvider } from './src/state/AccountProvider';

function App() {
  return (
    <SafeAreaProvider>
      <AccountProvider>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <RootNavigator />
      </AccountProvider>
    </SafeAreaProvider>
  );
}

export default App;
