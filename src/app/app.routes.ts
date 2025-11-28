import { Routes } from '@angular/router';

// Eager or lazy options:
// Eager: import components directly in the routes array (imports: [Component] in AppComponent).
// Lazy (recommended for splitting): use loadComponent callbacks.

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'overview'
  },
  {
    path: 'overview',
    title: 'Angular Overview Quiz',
    loadComponent: () =>
      import('./overview-quiz/overview-quiz.component').then(m => m.OverviewQuizComponent)
  },
  {
    path: 'cli',
    title: 'Angular CLI Quiz',
    loadComponent: () =>
      import('./cli-quiz/cli-quiz.component').then(m => m.CliQuizComponent)
  },
  {
    path: 'directives-pipes-services',
    title: 'Directives vs Components / Custom Pipes / Services Quiz',
    loadComponent: () =>
      import('./dcs-quiz/dcs-quiz.component').then(m => m.DcsQuizComponent)
  },
  {
    path: 'ngmodules-standalone',
    title: 'NgModules & Standalone Components Quiz',
    loadComponent: () =>
      import('./ng-standalone-quiz/ng-standalone-quiz.component').then(m => m.NgStandaloneQuizComponent)
  },
  // Fallback
  {
    path: '**',
    redirectTo: 'overview'
  }
];