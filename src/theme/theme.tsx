import React, { createContext, useContext } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { ViewStyle, TextStyle } from 'react-native';

export const palette = {
  primary: '#0F5132', // Dark green
  primaryDark: '#0A3D26',
  accent: '#198754', // Medium green
  greenLight: '#20C997', // Light green
  white: '#FFFFFF',
  offWhite: '#F7FAFF',
  card: '#0F5132',
  text: '#0F172A',
  mutedText: '#6B7280',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  cardGreen: '#0F5132' // Dark green for cards
};

type ThemeType = {
  colors: typeof palette;
  cardStyle: ViewStyle;
  title: TextStyle;
  body: TextStyle;
};

const theme: ThemeType = {
  colors: palette,
  cardStyle: {
    backgroundColor: palette.white,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 20,
    elevation: 4
  },
  title: { fontSize: 22, fontWeight: '700', color: palette.text },
  body: { fontSize: 16, color: palette.mutedText }
};

const ThemeContext = createContext(theme);

export const useAppTheme = () => useContext(ThemeContext);

export const AppThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const BlueGradient: React.FC<React.PropsWithChildren<{ height?: number; radius?: number }>> = ({ children, height = 180, radius = 20 }) => {
  return (
    <LinearGradient
      colors={[palette.primary, palette.accent]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ height, borderRadius: radius }}
    >
      {children}
    </LinearGradient>
  );
};

export const GreenGradient: React.FC<React.PropsWithChildren<{ height?: number; radius?: number }>> = ({ children, height = 180, radius = 20 }) => {
  return (
    <LinearGradient
      colors={[palette.primary, palette.accent, palette.greenLight]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ height, borderRadius: radius }}
    >
      {children}
    </LinearGradient>
  );
};


