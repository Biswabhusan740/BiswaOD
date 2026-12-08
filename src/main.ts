import '@angular/compiler'
import { registerLocaleData } from '@angular/common'
import localeEnIn from '@angular/common/locales/en-IN'
import { LOCALE_ID, provideZonelessChangeDetection } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { provideRouter, withInMemoryScrolling } from '@angular/router'
import { AppComponent } from './app/app.component'
import { APP_ROUTES } from './app/app.routes'
import './index.css'
import './styles/site.scss'

registerLocaleData(localeEnIn)

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(APP_ROUTES, withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })),
    { provide: LOCALE_ID, useValue: 'en-IN' },
  ],
}).catch(console.error)
