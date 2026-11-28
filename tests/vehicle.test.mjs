import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePrice, filterVehicles, vehiclePayload, emptyVehicle } from '../src/utils/vehicle.mjs';
test('preço: formatos decimal e brasileiro', () => {
  for (const input of ['50000.50', '50000,50', '50.000,50']) assert.equal(parsePrice(input), 50000.5);
  assert.equal(parsePrice('50.000'), 50000);
  assert.ok(Number.isNaN(parsePrice('xyz')));
  assert.ok(Number.isNaN(parsePrice('1.2.3')));
});
test('payload converte ano e preço, remove espaços', () => {
  assert.deepEqual(vehiclePayload({ ...emptyVehicle, marca: ' Toyota ', modelo: 'Corolla', tipo: 'Sedan', ano: '2024', preco: '85.000,50' }, 2026), { marca: 'Toyota', modelo: 'Corolla', tipo: 'Sedan', ano: 2024, preco: 85000.5, tipoPreco: 'À vista', status: 'Disponível' });
});
test('payload rejeita campos ausentes, ano, preço e status inválidos', () => {
  const base = { ...emptyVehicle, marca: 'Fiat', modelo: 'Uno', tipo: 'Hatch', ano: '2020', preco: '15000' };
  for (const changes of [{ marca: '' }, { ano: '1989' }, { ano: '2028' }, { ano: '2020.5' }, { preco: '0' }, { status: 'Outro' }, { tipoPreco: 'Outro' }]) assert.throws(() => vehiclePayload({ ...base, ...changes }, 2026));
});
test('busca e filtro por status combinados', () => {
  const vehicles = [{ marca: 'Citroën', modelo: 'C3', tipo: 'Hatch', status: 'Disponível' }, { marca: 'Fiat', modelo: 'Uno', tipo: 'Hatch', status: 'Vendido' }];
  assert.equal(filterVehicles(vehicles, 'citroen', 'Todos').length, 1);
  assert.equal(filterVehicles(vehicles, 'hatch', 'Vendido')[0].marca, 'Fiat');
  assert.equal(filterVehicles(vehicles, 'toyota', 'Todos').length, 0);
});
