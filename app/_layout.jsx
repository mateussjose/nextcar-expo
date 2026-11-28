import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from '../src/stores/authStore';
import { colors } from '../src/constants/theme';
export default function RootLayout() {
  const restore = useAuthStore(s => s.restore);
  useEffect(() => { void restore(); }, [restore]);
  return <><StatusBar style="light" /><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} /></>;
}
