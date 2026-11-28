import { useState } from 'react';
import { Image, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, ErrorMessage, Field, Heading, Page, Txt } from './ui';
import { useAuthStore } from '../stores/authStore';
export default function AuthForm({ mode }) {
  const signup = mode === 'signup';
  const [nome, setNome] = useState(''), [email, setEmail] = useState(''), [senha, setSenha] = useState(''), [confirmar, setConfirmar] = useState('');
  const [validation, setValidation] = useState(null);
  const [created, setCreated] = useState(false);
  const { busy, error, authenticate, clearError } = useAuthStore();
  async function submit() {
    setValidation(null); clearError();
    if (!email.trim() || !senha || (signup && !nome.trim())) return setValidation('Preencha todos os campos.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setValidation('Informe um e-mail válido.');
    if (signup && senha.length < 6) return setValidation('Use pelo menos 6 caracteres na senha.');
    if (signup && senha !== confirmar) return setValidation('As senhas não coincidem.');
    try { await authenticate(mode, { nome: nome.trim(), email: email.trim(), senha }); }
    catch { if (signup) setCreated(true); }
  }
  return <Page><View style={{ gap: 12, paddingTop: 12 }}><Image source={require('../../assets/images/imagemfundo.png')} style={{ width: '100%', height: 180, borderRadius: 16 }} resizeMode="cover" /><Heading kicker="NEXT • GESTÃO AUTOMOTIVA" title={signup ? 'Crie sua conta' : 'Bem-vindo à Next'} subtitle={signup ? 'Faça parte da operação comercial.' : 'Acesse seu painel de veículos e vendas.'} /></View><Card>
    {signup && <Field label="Nome" value={nome} onChangeText={setNome} autoComplete="name" editable={!busy} />}
    <Field label="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" autoComplete="email" editable={!busy} />
    <Field label="Senha" value={senha} onChangeText={setSenha} secureTextEntry autoCapitalize="none" autoComplete={signup ? 'new-password' : 'current-password'} editable={!busy} />
    {signup && <Field label="Confirmar senha" value={confirmar} onChangeText={setConfirmar} secureTextEntry editable={!busy} />}
    <ErrorMessage error={validation || error} />
    {created && <Txt muted>Se o cadastro foi concluído, tente entrar com seu e-mail e senha.</Txt>}
    <Button title={signup ? 'Criar conta' : 'Entrar'} busy={busy} onPress={submit} />
    <Button title={signup ? 'Já tenho uma conta' : 'Criar uma conta'} secondary disabled={busy} onPress={() => { clearError(); router.replace(signup ? '/login' : '/signup'); }} />
  </Card><Txt muted>Controle seu estoque e acompanhe negociações em um só lugar.</Txt></Page>;
}
