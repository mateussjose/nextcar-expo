import { create } from 'zustand';
import { vehiclesApi, salesApi, usersApi, dashboardApi } from '../services/api';

const initial = () => ({ vehicles: [], sales: [], users: [], stats: null, loading: {}, errors: {}, loaded: {} });
const loaders = { vehicles: vehiclesApi.list, sales: salesApi.list, users: usersApi.list, stats: dashboardApi.stats };
let generation = 0;
const requestIds = {};
export const useDataStore = create((set, get) => ({
  ...initial(),
  reset() { generation++; set(initial()); },
  async load(resource) {
    const session = generation;
    const id = (requestIds[resource] || 0) + 1;
    requestIds[resource] = id;
    const current = () => session === generation && requestIds[resource] === id;
    set(s => ({ loading: { ...s.loading, [resource]: true }, errors: { ...s.errors, [resource]: null } }));
    try {
      const result = await loaders[resource]();
      if (current()) set(s => ({ [resource]: result, loaded: { ...s.loaded, [resource]: true } }));
    } catch (error) {
      if (current()) set(s => ({ errors: { ...s.errors, [resource]: error.message || 'Não foi possível carregar os dados.' } }));
    } finally {
      if (current()) set(s => ({ loading: { ...s.loading, [resource]: false } }));
    }
  },
  async mutate(action, ...args) {
    const session = generation;
    const result = await action(...args);
    if (session === generation) await Promise.all(['vehicles', 'sales', 'stats'].map(get().load));
    return result;
  },
}));
