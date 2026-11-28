import { router } from 'expo-router';
import { Button, Card, Heading, Page, ResourceState, Txt } from '../../../src/components/ui';
import { useResource } from '../../../src/utils/useResource';
import { dateLabel, money } from '../../../src/utils/vehicle.mjs';
import { colors } from '../../../src/constants/theme';
export default function Sales() {
  const state = useResource('sales');
  return <Page><Heading kicker="MOVIMENTAÇÕES" title="Vendas" subtitle="Histórico de negociações e veículos vendidos." /><Button title="Nova venda pelo estoque" icon="add" onPress={() => router.push('/veiculos')} /><Button title="Atualizar vendas" secondary icon="refresh" onPress={state.refresh} /><ResourceState state={state} empty={!state.data.length && 'Nenhuma venda registrada.'}>{state.data.map(sale => <Card key={sale.id}><Txt muted>{dateLabel(sale.data)}</Txt><Txt style={{ fontSize: 19, fontWeight: '800' }}>{sale.veiculo?.marca || 'Veículo'} {sale.veiculo?.modelo || ''}</Txt><Txt muted>Consultor: {sale.consultor || 'Não informado'}</Txt><Txt style={{ color: colors.green, fontSize: 23, fontWeight: '800' }}>{money(sale.valorFinal)}</Txt>{sale.veiculo?.id && <Button title="Ver veículo relacionado" icon="link-outline" secondary onPress={() => router.push({ pathname: '/veiculos/[id]', params: { id: sale.veiculo.id } })} />}</Card>)}</ResourceState></Page>;
}
