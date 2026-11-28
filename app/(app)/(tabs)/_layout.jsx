import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors as c } from '../../../src/constants/theme';
const tab = (title, icon) => ({ title, tabBarIcon: ({ color, size }) => <Ionicons name={icon} color={color} size={size} /> });
export default function TabLayout() {
  return <Tabs screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: c.panel, borderTopColor: c.border }, tabBarActiveTintColor: c.accent, tabBarInactiveTintColor: c.muted, sceneStyle: { backgroundColor: c.bg }, tabBarLabelStyle: { fontSize: 11, fontWeight: '600' } }}>
    <Tabs.Screen name="index" options={tab('Home', 'home-outline')} />
    <Tabs.Screen name="veiculos" options={tab('Veículos', 'car-sport-outline')} />
    <Tabs.Screen name="vendas" options={tab('Vendas', 'bar-chart-outline')} />
    <Tabs.Screen name="usuarios" options={tab('Usuários', 'people-outline')} />
    <Tabs.Screen name="sobre" options={tab('Sobre', 'information-circle-outline')} />
  </Tabs>;
}
