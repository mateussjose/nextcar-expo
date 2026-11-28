import { create } from 'zustand';
import { authApi } from '../services/api';
import { useDataStore } from './dataStore';

export const useAuthStore = create((set, get) => ({
  user: null, ready: false, busy: false, error: null,
  async restore() {
    try { set({ user: await authApi.restore(), error: null }); }
    catch (error) { set({ user: null, error: error.message }); }
    finally { set({ ready: true }); }
  },
  async authenticate(mode, { nome, email, senha }) {
    if (get().busy) return;
    set({ busy: true, error: null });
    try {
      const user = mode === 'signup' ? await authApi.signup(nome, email, senha) : await authApi.login(email, senha);
      useDataStore.getState().reset();
      set({ user });
    } catch (error) { set({ error: error.message || 'Falha na autenticação.' }); throw error; }
    finally { set({ busy: false }); }
  },
  clearError() { set({ error: null }); },
  async logout() {
    if (get().busy) return;
    set({ busy: true, error: null });
    try { await authApi.logout(); }
    catch (error) { set({ error: 'Sessão local encerrada. Não foi possível confirmar o logout no servidor.' }); }
    finally { useDataStore.getState().reset(); set({ user: null, busy: false }); }
  },
}));
