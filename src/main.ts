import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { ShellComponent } from './app/layout/shell/shell.component';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideRouterStore } from '@ngrx/router-store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { TASKS_FEATURE } from './app/tasks/state/tasks.reducer';
import { TasksEffects } from './app/tasks/state/tasks.effects';
import { importProvidersFrom } from '@angular/core';
import { MatNativeDateModule } from '@angular/material/core';  


bootstrapApplication(ShellComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    provideStore({ [TASKS_FEATURE.name]: TASKS_FEATURE.reducer }),
    provideEffects([TasksEffects]),
    provideRouterStore(),
    provideStoreDevtools({ maxAge: 25 }),
    importProvidersFrom(MatNativeDateModule)
  ]
});