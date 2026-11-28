import { router } from 'expo-router';
import { Back, Heading, Page } from '../../../../src/components/ui';
import VehicleForm from '../../../../src/components/VehicleForm';
import { vehiclesApi } from '../../../../src/services/api';
import { useDataStore } from '../../../../src/stores/dataStore';
export default function NewVehicle() {
  const mutate = useDataStore(s => s.mutate);
  return <Page><Back onPress={() => router.canGoBack() ? router.back() : router.replace('/veiculos')} /><Heading kicker="INVENTÁRIO" title="Novo veículo" subtitle="Preencha os dados para adicionar ao estoque." /><VehicleForm onSave={async data => { const vehicle = await mutate(vehiclesApi.create, data); router.replace({ pathname: '/veiculos/[id]', params: { id: vehicle.id } }); }} /></Page>;
}
