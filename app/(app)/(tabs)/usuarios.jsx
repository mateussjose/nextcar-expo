import { View } from 'react-native';
import { Button, Card, Heading, Page, ResourceState, Txt } from '../../../src/components/ui';
import { useResource } from '../../../src/utils/useResource';
import { useAuthStore } from '../../../src/stores/authStore';
import { colors } from '../../../src/constants/theme';
export default function Users() {
  const state = useResource('users'), current = useAuthStore(s => s.user);
  return <Page><Heading kicker="EQUIPE COMERCIAL" title="Usuários" subtitle="Contas cadastradas no sistema Next." /><Button title="Atualizar usuários" icon="refresh" secondary onPress={state.refresh} /><ResourceState state={state} empty={!state.data.length && 'Nenhum usuário encontrado.'}>{state.data.map(user => <Card key={user.id}><View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}><View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: colors.darkRed, alignItems: 'center', justifyContent: 'center' }}><Txt style={{ fontWeight: '800' }}>{(user.nome || user.email || 'U').slice(0, 2).toUpperCase()}</Txt></View><View style={{ flex: 1, gap: 4 }}><Txt style={{ fontWeight: '800' }}>{user.nome || 'Usuário'}{user.id === current?.id ? ' (você)' : ''}</Txt><Txt muted>{user.email}</Txt><Txt muted>{user.role || 'Consultor'}</Txt></View></View></Card>)}</ResourceState></Page>;
}
