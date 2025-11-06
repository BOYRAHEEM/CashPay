import React from 'react';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './navigation/AppNavigator';
import { AppThemeProvider } from './theme/theme';
import { AppProviders } from './providers/AppProviders';

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#F7FAFF'
  }
};

export default function App() {
  return (
    <AppThemeProvider>
      <AppProviders>
        <NavigationContainer theme={navTheme}>
          <StatusBar style="light" />
          <AppNavigator />
        </NavigationContainer>
      </AppProviders>
    </AppThemeProvider>
  );
}


