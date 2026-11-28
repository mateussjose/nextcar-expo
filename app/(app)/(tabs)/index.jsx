import { Image, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Heading, Page, ResourceState, Txt } from '../../../src/components/ui';
import { useAuthStore } from '../../../src/stores/authStore';
import { useResource } from '../../../src/utils/useResource';
import { colors } from '../../../src/constants/theme';
import { money } from '../../../src/utils/vehicle.mjs';
export default function Home() {
  const { user, busy, logout } = useAuthStore();
  const stats = useResource('stats'), sales = useResource('sales');
  const data = stats.data || {};
  const metrics = [['Total de veículos', data.totalVeiculos], ['Disponíveis', data.disponiveis], ['Reservados', data.reservados], ['Vendidos', data.vendidos], ['Vendas no mês', data.vendasNoMes], ['Conversão', data.taxaConversao == null ? '—' : `${data.taxaConversao}%`]];
  return <Page><Heading kicker="NEXT / VISÃO GERAL" title="Home" subtitle={`Olá, ${user?.nome || 'usuário'}. Acompanhe sua operação.`} />
    <Card style={{ backgroundColor: colors.darkRed }}><Image source={require('../../../assets/images/carro.png')} style={{ width: '100%', height: 125 }} resizeMode="contain" /><Txt style={{ fontSize: 22, fontWeight: '800' }}>Gestão automotiva</Txt><Txt muted>Estoque, reservas e vendas conectados.</Txt><Button title="Gerenciar veículos" icon="car-outline" onPress={() => router.push('/veiculos')} /></Card>
    <Button title="Atualizar indicadores" icon="refresh" secondary onPress={() => { void stats.refresh(); void sales.refresh(); }} />
    <ResourceState state={stats}><View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>{metrics.map(([label, value]) => <Card key={label} style={{ flexBasis: '46%', flexGrow: 1 }}><Txt muted>{label}</Txt><Txt style={{ fontSize: 26, fontWeight: '800' }}>{value ?? '—'}</Txt></Card>)}</View><Card><Txt muted>Receita no mês</Txt><Txt style={{ fontSize: 26, color: colors.green, fontWeight: '800' }}>{money(data.receitaNoMes)}</Txt></Card></ResourceState>
    <Heading title="Vendas recentes" /><ResourceState state={sales} empty={!sales.data.length && 'Nenhuma venda registrada.'}>{sales.data.slice(0, 3).map(sale => <Card key={sale.id}><Txt style={{ fontWeight: '700' }}>{sale.veiculo?.marca || 'Veículo'} {sale.veiculo?.modelo || ''}</Txt><Txt muted>{sale.consultor}</Txt><Txt>{money(sale.valorFinal)}</Txt></Card>)}</ResourceState>
    <Card><Txt style={{ fontWeight: '700' }}>{user?.nome}</Txt><Txt muted>{user?.role} • {user?.email}</Txt><Button title="Sair da conta" icon="log-out-outline" secondary busy={busy} onPress={logout} /></Card>
  </Page>;
}
