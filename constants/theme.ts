import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6200ee',
    secondaryContainer: '#03dac6',
    background: '#f6f6f6',
    surface: '#ffffff',
    error: '#B00020',
    onPrimary: '#ffffff',
    onSurface: '#000000',
  },
};

// constants/theme/index.ts
export const Colors = {
  light: {
    text: '#000000',
    background: '#f6f6f6',
    primary: '#6200ee',
    card: '#ffffff',
    border: '#cccccc',
    notification: '#ff80ab',
  },
  dark: {
    text: '#ffffff',
    background: '#121212',
    primary: '#bb86fc',
    card: '#1f1f1f',
    border: '#272727',
    notification: '#ff80ab',
  },
};
