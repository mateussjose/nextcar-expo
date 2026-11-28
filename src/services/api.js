import Parse, { requireConfig } from './parse';

function cloud(name, params = {}) {
  requireConfig();
  return Parse.Cloud.run(name, params);
}
function profile(user) {
  return { id: user.id, nome: user.get('nome') || user.get('username'), email: user.get('email') || user.get('username'), role: user.get('role') || 'Consultor' };
}
export const authApi = {
  async restore() {
    requireConfig();
    const user = await Parse.User.currentAsync();
    if (!user) return null;
    try { await user.fetch(); }
    catch (error) {
      if (error.code === 209 || error.code === 101) { await Parse.User.logOut().catch(() => {}); return null; }
      throw error;
    }
    return profile(user);
  },
  async login(email, senha) {
    requireConfig();
    return profile(await Parse.User.logIn(email, senha));
  },
  async signup(nome, email, senha) {
    await cloud('registerUser', { nome, email, senha });
    return this.login(email, senha);
  },
  async logout() { requireConfig(); await Parse.User.logOut(); },
};
export const vehiclesApi = {
  list: () => cloud('listVehicles'),
  create: (data) => cloud('createVehicle', data),
  update: (vehicleId, data) => cloud('updateVehicle', { vehicleId, ...data }),
  remove: (vehicleId) => cloud('deleteVehicle', { vehicleId }),
  reserve: (vehicleId) => cloud('reserveVehicle', { vehicleId }),
  cancelReservation: (vehicleId) => cloud('cancelReservation', { vehicleId }),
};
export const salesApi = {
  list: () => cloud('listSales'),
  create: (vehicleId, consultor, valorFinal) => cloud('registerSale', { vehicleId, consultor, valorFinal }),
};
export const usersApi = { list: () => cloud('listUsers') };
export const dashboardApi = { stats: () => cloud('dashboardStats') };
