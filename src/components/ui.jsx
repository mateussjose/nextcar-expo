import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors as c } from '../constants/theme';

export function Page({ children }) {
  return <SafeAreaView style={s.safe} edges={['top', 'left', 'right']}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>{children}</ScrollView></SafeAreaView>;
}
export function Heading({ kicker, title, subtitle }) {
  return <View style={{ gap: 5 }}>{kicker && <Text style={s.kicker}>{kicker}</Text>}<Text accessibilityRole="header" style={s.title}>{title}</Text>{subtitle && <Text style={s.muted}>{subtitle}</Text>}</View>;
}
export function Txt({ children, muted = false, style }) { return <Text style={[muted ? s.muted : s.text, style]}>{children}</Text>; }
export function Card({ children, style }) { return <View style={[s.card, style]}>{children}</View>; }
export function Button({ title, onPress, icon, secondary = false, disabled = false, busy = false, style }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled: disabled || busy, busy }} disabled={disabled || busy} onPress={onPress} style={({ pressed }) => [s.button, secondary && s.secondary, (pressed || disabled || busy) && { opacity: 0.65 }, style]}>{busy ? <ActivityIndicator color={c.text} /> : <>{icon && <Ionicons name={icon} color={c.text} size={19} />}<Text style={s.buttonText}>{title}</Text></>}</Pressable>;
}
export function Field({ label, ...props }) {
  return <View style={{ gap: 6 }}><Text style={s.label}>{label}</Text><TextInput accessibilityLabel={label} placeholderTextColor={c.muted} style={s.input} {...props} /></View>;
}
export function Choices({ label, options, value, onChange, disabled = false }) {
  return <View style={{ gap: 8 }}>{label && <Text style={s.label}>{label}</Text>}<View style={s.wrap}>{options.map(option => <Pressable key={option} accessibilityRole="radio" accessibilityState={{ checked: value === option, disabled }} disabled={disabled} onPress={() => onChange(option)} style={[s.chip, value === option && s.chipActive]}><Text style={[s.chipText, value === option && { color: c.text }]}>{option}</Text></Pressable>)}</View></View>;
}
export function Status({ value }) {
  const color = value === 'Disponível' ? c.green : value === 'Reservado' ? c.amber : c.accent;
  return <View style={[s.status, { borderColor: color }]}><Text style={{ color, fontSize: 12, fontWeight: '700' }}>{value || 'Sem status'}</Text></View>;
}
export function ErrorMessage({ error }) { return error ? <Text accessibilityRole="alert" style={s.error}>{error}</Text> : null; }
export function ResourceState({ state, empty, children }) {
  return <><ErrorMessage error={state.error} />{state.loading && <ActivityIndicator color={c.accent} />}{!state.loaded && state.error && <Button title="Tentar novamente" secondary onPress={state.refresh} />}{state.loaded && (empty ? <Card><Txt muted>{empty}</Txt></Card> : children)}</>;
}
export function Back({ onPress }) { return <Button title="Voltar" icon="arrow-back" secondary onPress={onPress} style={{ alignSelf: 'flex-start' }} />; }
export const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: c.bg },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 20, paddingBottom: 36, gap: 16 },
  kicker: { color: c.accent, fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  title: { color: c.text, fontSize: 30, fontWeight: '800', letterSpacing: -0.7 },
  text: { color: c.text, fontSize: 15, lineHeight: 21 },
  muted: { color: c.muted, fontSize: 14, lineHeight: 20 },
  label: { color: c.muted, fontSize: 13, fontWeight: '700' },
  card: { backgroundColor: c.panel, borderRadius: 16, borderWidth: 1, borderColor: c.border, padding: 16, gap: 12 },
  button: { minHeight: 46, backgroundColor: c.red, borderRadius: 10, paddingHorizontal: 15, paddingVertical: 12, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  secondary: { backgroundColor: c.surface, borderColor: c.border, borderWidth: 1 },
  buttonText: { color: c.text, fontSize: 14, fontWeight: '700', textAlign: 'center' },
  input: { backgroundColor: c.surface, borderColor: c.border, borderWidth: 1, minHeight: 48, borderRadius: 10, padding: 12, color: c.text, fontSize: 15 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { backgroundColor: c.surface, borderColor: c.border, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 11, borderRadius: 20 },
  chipActive: { backgroundColor: c.darkRed, borderColor: c.accent },
  chipText: { fontSize: 13, color: c.muted, fontWeight: '600' },
  status: { alignSelf: 'flex-start', paddingHorizontal: 9, paddingVertical: 5, borderWidth: 1, borderRadius: 20 },
  error: { color: '#FF9AA4', backgroundColor: '#300D15', borderColor: c.red, borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 14 },
});
