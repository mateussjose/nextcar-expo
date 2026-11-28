import { useMemo, useState } from 'react';
import { router } from 'expo-router';
import { Button, Choices, Field, Heading, Page, ResourceState, Txt } from '../../../../src/components/ui';
import VehicleCard from '../../../../src/components/VehicleCard';
import { useResource } from '../../../../src/utils/useResource';
import { filterVehicles, STATUSES } from '../../../../src/utils/vehicle.mjs';
export default function Vehicles() {
  const state = useResource('vehicles');
  const [search, setSearch] = useState(''), [status, setStatus] = useState('Todos');
  const vehicles = useMemo(() => filterVehicles(state.data, search, status), [state.data, search, status]);
  return <Page><Heading kicker="INVENTÁRIO" title="Veículos" subtitle="Cadastre, consulte e gerencie seu estoque." /><Button title="Novo veículo" icon="add" onPress={() => router.push('/veiculos/novo')} /><Field label="Buscar veículo" placeholder="Marca, modelo ou tipo" value={search} onChangeText={setSearch} /><Choices label="Filtrar por status" options={['Todos', ...STATUSES]} value={status} onChange={setStatus} /><Button title="Atualizar lista" icon="refresh" secondary onPress={state.refresh} />{state.loaded && <Txt muted>{vehicles.length} resultado(s)</Txt>}<ResourceState state={state} empty={!vehicles.length && 'Nenhum veículo encontrado.'}>{vehicles.map(vehicle => <VehicleCard key={vehicle.id} vehicle={vehicle} onPress={() => router.push({ pathname: '/veiculos/[id]', params: { id: vehicle.id } })} />)}</ResourceState></Page>;
}
