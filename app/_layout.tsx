import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { getSetting, saveSetting } from '../services/settingsService';

export default function Layout() {
  const systemScheme = useColorScheme();
  const [theme, setTheme] = useState<'light' | 'dark'>(systemScheme || 'light');

  useEffect(() => {
    (async () => {
      const savedTheme = await getSetting<'light' | 'dark'>('theme', systemScheme || 'light');
      setTheme(savedTheme || 'light');
    })();
  }, []);

  async function toggleTheme() {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    await saveSetting('theme', newTheme);
  }

  return (
    <ThemeProvider value={theme === 'light' ? DefaultTheme : DarkTheme}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: 'Notes',
            headerRight: () => (
              <button onClick={toggleTheme} style={{ marginRight: 10 }}>
                {theme === 'light' ? 'moode sombre' : 'mode clair'}
              </button>
            ),
          }}
        />
        <Stack.Screen name="auth" options={{ title: 'Authentification' }} />
        <Stack.Screen name="settings" options={{ title: 'Paramètres' }} />
      </Stack>
    </ThemeProvider>
  );
}
