import Parse from 'parse/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const appId = process.env.EXPO_PUBLIC_PARSE_APP_ID;
const jsKey = process.env.EXPO_PUBLIC_PARSE_JS_KEY;
const serverURL = process.env.EXPO_PUBLIC_PARSE_SERVER_URL || 'https://parseapi.back4app.com';
export const configured = Boolean(appId && jsKey);
if (configured) {
  Parse.setAsyncStorage(AsyncStorage);
  Parse.initialize(appId, jsKey);
  Parse.serverURL = serverURL.replace(/\/+$/, '');
}
export function requireConfig() {
  if (!configured) throw new Error('Configure o arquivo .env.local com o Application ID e JavaScript Key do Back4App.');
}
export default Parse;
