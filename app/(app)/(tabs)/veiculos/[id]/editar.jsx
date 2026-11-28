import { router, useLocalSearchParams } from 'expo-router';
import { Back, Heading, Page, ResourceState, Txt } from '../../../../../src/components/ui';
import VehicleForm from '../../../../../src/components/VehicleForm';
import { vehiclesApi } from '../../../../../src/services/api';
import { useDataStore } from '../../../../../src/stores/dataStore';
import { useResource } from '../../../../../src/utils/useResource';
export default function EditVehicle() {
  const { id } = useLocalSearchParams();
  const state = useResource('vehicles');
  const vehicle = state.data.find(v => v.id === id);
  const mutate = useDataStore(s => s.mutate);
  return <Page><Back onPress={() => router.canGoBack() ? router.back() : router.replace('/veiculos')} /><Heading kicker="INVENTÁRIO" title="Editar veículo" /><ResourceState state={state} empty={!vehicle && 'Veículo não encontrado.'}>{vehicle && (vehicle.status === 'Vendido' ? <Txt muted>Veículo vendido não pode ser editado.</Txt> : <VehicleForm key={id} vehicle={vehicle} onSave={async data => { await mutate(vehiclesApi.update, id, data); router.canGoBack() ? router.back() : router.replace({ pathname: '/veiculos/[id]', params: { id } }); }} />)}</ResourceState></Page>;
}
