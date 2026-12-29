import { Injectable } from '@angular/core';
import { PlatformHelper } from '@natec/mef-dev-platform-connector';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class EndpointService {
  private get pluginData() {
    return PlatformHelper.PluginDataSync as
      | { apiUrl?: string; alias?: string }
      | undefined;
  }

  get baseUrl(): string {
    const apiUrl = this.pluginData?.apiUrl ?? environment.apiUrl;
    const alias = this.pluginData?.alias ?? environment.alias;

    return `${apiUrl}/api/v2/${alias}`;
  }

  // Streaming fetch requests bypass Angular's HTTP interceptors.
  postEventStream(url: string, payload: unknown, signal: AbortSignal): Promise<Response> {
    const headers = new Headers({
      Accept: 'text/event-stream',
      'Content-Type': 'application/json',
    });
    const options: RequestInit = { method: 'POST', headers, body: JSON.stringify(payload), signal };

    if (environment.localDebug) {
      if (!PlatformHelper.usesApiKey || !PlatformHelper.isPlatformApiUrl(url)) {
        throw new Error('Expected a streaming endpoint on the configured API server.');
      }
      headers.set('ApiKey', environment.apiKey.trim());
      options.credentials = 'omit';
      options.redirect = 'error';
    }

    return fetch(url, options);
  }
}
