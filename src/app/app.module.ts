import { APP_BASE_HREF } from '@angular/common';
import {
  HTTP_INTERCEPTORS,
  HttpClient,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { inject, NgModule, provideAppInitializer } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {
  MefDevAuthInterceptor,
  PlatformHelper,
} from '@natec/mef-dev-platform-connector';
import { environment } from '../environments/environment';

import { AppRoutingModule } from './app-routing.module';
import { AppRootComponent } from './container/app-root/app-root.component';
import { PluginShellComponent } from './container/plugin-shell/plugin-shell.component';
import { PluginSidebarComponent } from './container/plugin-sidebar/plugin-sidebar.component';

@NgModule({
  declarations: [
    AppRootComponent,
    PluginShellComponent,
    PluginSidebarComponent,
  ],
  imports: [BrowserModule, BrowserAnimationsModule, AppRoutingModule],
  providers: [
    {
      provide: APP_BASE_HREF,
      useFactory: PlatformHelper.getAppBasePath,
    },
    provideAppInitializer(loadPluginData),
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: MefDevAuthInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppRootComponent],
})
export class AppModule {}

function loadPluginData() {
  if (!environment.localDebug) {
    return PlatformHelper.loadPlatformOptions();
  }

  return PlatformHelper.setOptions({
    httpClient: inject(HttpClient),
    alias: environment.alias,
    apiUrl: environment.apiUrl,
    pluginName: 'ai-llm-ui',
    apiKey: environment.apiKey.trim(),
  });
}
