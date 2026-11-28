import { Stack } from 'expo-router';
import { colors } from '../../../../src/constants/theme';
export default function SectionLayout() { return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />; }
