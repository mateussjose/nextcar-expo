import Parse from 'parse';
import { EventEmitter } from 'events';

const appId = process.env.EXPO_PUBLIC_PARSE_APP_ID;
const jsKey = process.env.EXPO_PUBLIC_PARSE_JS_KEY;

const serverURL =
  process.env.EXPO_PUBLIC_PARSE_SERVER_URL ||
  'https://parseapi.back4app.com';

export const configured = Boolean(appId && jsKey);

Parse.CoreManager.setEventEmitter(EventEmitter);

if (configured) {
  Parse.initialize(appId, jsKey);
  Parse.serverURL = serverURL.replace(/\/+$/, '');
}

export function requireConfig() {
  if (!configured) {
    throw new Error(
      'Configure o arquivo .env.local com as credenciais do Back4App.'
    );
  }
}

export default Parse;