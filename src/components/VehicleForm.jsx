import { useState } from 'react';
import { Button, Card, Choices, ErrorMessage, Field } from './ui';
import { emptyVehicle, PAYMENTS, vehiclePayload } from '../utils/vehicle.mjs';

export default function VehicleForm({ vehicle, onSave }) {
  const [form, setForm] = useState(() => vehicle ? { ...emptyVehicle, ...vehicle, ano: String(vehicle.ano ?? ''), preco: String(vehicle.preco ?? '') } : { ...emptyVehicle });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const change = (key, value) => setForm(old => ({ ...old, [key]: value }));
  async function submit() {
    if (busy) return;
    setError(null); setBusy(true);
    try { await onSave(vehiclePayload(form)); }
    catch (e) { setError(e.message || 'Não foi possível salvar.'); }
    finally { setBusy(false); }
  }
  return <Card>
    <Field label="Marca" value={form.marca} onChangeText={v => change('marca', v)} placeholder="Ex.: Toyota" editable={!busy} />
    <Field label="Modelo" value={form.modelo} onChangeText={v => change('modelo', v)} placeholder="Ex.: Corolla" editable={!busy} />
    <Field label="Ano" value={form.ano} onChangeText={v => change('ano', v)} keyboardType="number-pad" placeholder="2024" editable={!busy} />
    <Field label="Preço (R$)" value={form.preco} onChangeText={v => change('preco', v)} keyboardType="decimal-pad" placeholder="85000,00" editable={!busy} />
    <Field label="Tipo" value={form.tipo} onChangeText={v => change('tipo', v)} placeholder="Ex.: SUV, Sedan, Hatch" editable={!busy} />
    <Choices label="Forma de pagamento" options={PAYMENTS} value={form.tipoPreco} onChange={v => change('tipoPreco', v)} disabled={busy} />
    <Choices label="Status" options={['Disponível', 'Reservado']} value={form.status} onChange={v => change('status', v)} disabled={busy} />
    <ErrorMessage error={error} />
    <Button title={vehicle ? 'Salvar alterações' : 'Cadastrar veículo'} icon="checkmark" busy={busy} onPress={submit} />
  </Card>;
}
