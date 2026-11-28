export const STATUSES = ['Disponível', 'Reservado', 'Vendido'];
export const PAYMENTS = ['À vista', 'Financiado'];
export const emptyVehicle = { marca: '', modelo: '', ano: '', preco: '', tipo: '', tipoPreco: 'À vista', status: 'Disponível' };
export function parsePrice(input) {
  const value = String(input ?? '').trim();
  // Aceita 50000, 50000.50, 50000,50 e 50.000,50.
  if (!/^(?:\d+(?:[.,]\d{1,2})?|\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?)$/.test(value)) return NaN;
  return Number(value.includes(',') ? value.replace(/\./g, '').replace(',', '.') : /^\d{1,3}(?:\.\d{3})+$/.test(value) ? value.replace(/\./g, '') : value);
}
export function vehiclePayload(form, year = new Date().getFullYear()) {
  const marca = form.marca.trim(), modelo = form.modelo.trim(), tipo = form.tipo.trim();
  const ano = Number(form.ano), preco = parsePrice(form.preco);
  if (!marca || !modelo || !tipo) throw new Error('Informe marca, modelo e tipo.');
  if (!Number.isInteger(ano) || ano < 1990 || ano > year + 1) throw new Error(`Ano deve estar entre 1990 e ${year + 1}.`);
  if (!Number.isFinite(preco) || preco <= 0) throw new Error('Informe um preço maior que zero.');
  if (!STATUSES.includes(form.status) || !PAYMENTS.includes(form.tipoPreco)) throw new Error('Selecione status e pagamento válidos.');
  return { marca, modelo, ano, preco, tipo, tipoPreco: form.tipoPreco, status: form.status };
}
export function filterVehicles(vehicles, search, status) {
  const normalize = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const query = normalize(search).trim();
  return vehicles.filter(v => (status === 'Todos' || v.status === status) && normalize(`${v.marca} ${v.modelo} ${v.tipo}`).includes(query));
}
export function money(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value) || 0);
}
export function dateLabel(value) {
  const date = new Date(value?.iso ?? value);
  return value && !Number.isNaN(date.getTime()) ? date.toLocaleDateString('pt-BR') : 'Data não informada';
}
