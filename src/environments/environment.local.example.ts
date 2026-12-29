import { PLUGIN_VERSION } from './version';

// Copy to the gitignored environment.local.ts and set a namespace ApiKey there.
// Only the local Angular configuration uses the copy.
export const environment = {
  localDebug: true,
  version: PLUGIN_VERSION.version,
  alias: 'ai',
  apiUrl: 'https://stage-api.mef.dev',
  apiKey: ''
};
