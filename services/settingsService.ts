import AsyncStorage from '@react-native-async-storage/async-storage';

export async function saveSetting(key: string, value: any): Promise<void> {
  const str = JSON.stringify(value);
  await AsyncStorage.setItem(`@setting:${key}`, str);
}

export async function getSetting<T = any>(key: string, defaultValue: T | null = null): Promise<T | null> {
  const raw = await AsyncStorage.getItem(`@setting:${key}`);
  if (!raw) return defaultValue;
  try { return JSON.parse(raw) as T; } catch { return defaultValue; }
}
