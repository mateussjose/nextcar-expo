import { useState } from 'react';
import { Image } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Back, Button, Card, ErrorMessage, Heading, Page, ResourceState, Status, Txt } from '../../../../../src/components/ui';
import { useResource } from '../../../../../src/utils/useResource';
import { money } from '../../../../../src/utils/vehicle.mjs';
import { vehiclesApi } from '../../../../../src/services/api';
import { useDataStore } from '../../../../../src/stores/dataStore';
export default function VehicleDetails() {
  const { id } = useLocalSearchParams();
  const state = useResource('vehicles');
  const vehicle = state.data.find(item => item.id === id);
  const mutate = useDataStore(s => s.mutate);
  const [busy, setBusy] = useState(false), [error, setError] = useState(null), [confirm, setConfirm] = useState(false);
  async function act(action, remove = false) {
    setBusy(true); setError(null);
    try { await mutate(action, id); if (remove) router.replace('/veiculos'); }
    catch (e) { setError(e.message || 'Não foi possível concluir a operação.'); }
    finally { setBusy(false); setConfirm(false); }
  }
  return <Page><Back onPress={() => router.canGoBack() ? router.back() : router.replace('/veiculos')} /><Heading kicker="INVENTÁRIO" title="Detalhes do veículo" /><ResourceState state={state} empty={!vehicle && 'Veículo não encontrado.'}>{vehicle && <><Card><Image source={require('../../../../../assets/images/carro.png')} style={{ width: '100%', height: 160 }} resizeMode="contain" accessibilityLabel="Imagem ilustrativa de carro" /><Status value={vehicle.status} /><Txt style={{ fontSize: 26, fontWeight: '800' }}>{vehicle.marca} {vehicle.modelo}</Txt><Txt muted>Ano: {vehicle.ano} • Tipo: {vehicle.tipo}</Txt><Txt style={{ fontSize: 24, fontWeight: '800' }}>{money(vehicle.preco)}</Txt><Txt muted>Pagamento: {vehicle.tipoPreco}</Txt></Card><ErrorMessage error={error} />{vehicle.status !== 'Vendido' ? <Card><Button title="Editar veículo" icon="create-outline" disabled={busy} onPress={() => router.push({ pathname: '/veiculos/[id]/editar', params: { id } })} />{vehicle.status === 'Disponível' && <Button title="Reservar veículo" secondary disabled={busy} onPress={() => act(vehiclesApi.reserve)} />}{vehicle.status === 'Reservado' && <Button title="Cancelar reserva" secondary disabled={busy} onPress={() => act(vehiclesApi.cancelReservation)} />}<Button title="Registrar venda" icon="cash-outline" secondary disabled={busy} onPress={() => router.push({ pathname: '/veiculos/[id]/vender', params: { id } })} />{confirm ? <><Txt>Confirma a exclusão? Esta ação não pode ser desfeita.</Txt><Button title="Confirmar exclusão" busy={busy} onPress={() => act(vehiclesApi.remove, true)} /><Button title="Cancelar" secondary disabled={busy} onPress={() => setConfirm(false)} /></> : <Button title="Excluir veículo" icon="trash-outline" secondary disabled={busy} onPress={() => setConfirm(true)} />}</Card> : <Card><Txt muted>Veículos vendidos não podem ser editados ou excluídos.</Txt></Card>}</>}</ResourceState></Page>;
}
