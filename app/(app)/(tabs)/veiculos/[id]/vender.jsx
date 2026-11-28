import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { Back, Button, Card, ErrorMessage, Field, Heading, Page, ResourceState, Txt } from '../../../../../src/components/ui';
import { salesApi } from '../../../../../src/services/api';
import { useAuthStore } from '../../../../../src/stores/authStore';
import { useDataStore } from '../../../../../src/stores/dataStore';
import { useResource } from '../../../../../src/utils/useResource';
import { money, parsePrice } from '../../../../../src/utils/vehicle.mjs';
export default function SellVehicle() {
  const { id } = useLocalSearchParams();
  const state = useResource('vehicles'), vehicle = state.data.find(v => v.id === id);
  const user = useAuthStore(s => s.user), mutate = useDataStore(s => s.mutate);
  const [consultor, setConsultor] = useState(user?.nome || ''), [valor, setValor] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState(null);
  async function submit() {
    setError(null); const price = parsePrice(valor);
    if (!consultor.trim() || !Number.isFinite(price) || price <= 0) return setError('Informe o consultor e um valor final maior que zero.');
    setBusy(true);
    try { await mutate(salesApi.create, id, consultor.trim(), price); router.replace('/vendas'); }
    catch (e) { setError(e.message || 'Não foi possível registrar a venda.'); }
    finally { setBusy(false); }
  }
  return <Page><Back onPress={() => router.canGoBack() ? router.back() : router.replace('/veiculos')} /><Heading kicker="MOVIMENTAÇÕES" title="Registrar venda" /><ResourceState state={state} empty={!vehicle && 'Veículo não encontrado.'}>{vehicle && (vehicle.status === 'Vendido' ? <Txt muted>Este veículo já foi vendido.</Txt> : <Card><Txt style={{ fontWeight: '800', fontSize: 20 }}>{vehicle.marca} {vehicle.modelo}</Txt><Txt muted>Preço anunciado: {money(vehicle.preco)}</Txt><Field label="Consultor" value={consultor} onChangeText={setConsultor} editable={!busy} /><Field label="Valor final (R$)" value={valor} onChangeText={setValor} keyboardType="decimal-pad" editable={!busy} placeholder={String(vehicle.preco)} /><ErrorMessage error={error} /><Button title="Confirmar venda" icon="checkmark" busy={busy} onPress={submit} /></Card>)}</ResourceState></Page>;
}
