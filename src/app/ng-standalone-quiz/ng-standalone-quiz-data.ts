export interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number; // 0-based
  explanation: string;
  code?: string;
}

export const NG_STANDALONE_QUESTIONS: QuizQuestion[] = [
  // NgModules: concepts and purpose
  {
    id: 1,
    text: 'What is the primary purpose of an Angular NgModule?',
    options: [
      'To replace TypeScript compilation',
      'To group and organize related declarations, providers, and imports into a cohesive unit',
      'To control browser refresh cycles',
      'To manage server-side rendering only'
    ],
    correctIndex: 1,
    explanation: 'NgModules bundle components, directives, pipes, and services, and define compilation context and dependency boundaries.'
  },
  {
    id: 2,
    text: 'Which items typically appear under NgModule "declarations"?',
    options: [
      'Components, directives, and pipes defined in this module',
      'Services to be injected app-wide',
      'Global styles and assets',
      'Environment configurations'
    ],
    correctIndex: 0,
    explanation: 'Declarations declare view classes (components, directives, pipes) that belong to the module.'
  },
  {
    id: 3,
    text: 'Which NgModule property controls external modules that this module depends on?',
    options: ['exports', 'imports', 'providers', 'bootstrap'],
    correctIndex: 1,
    explanation: '"imports" brings in other NgModules’ exported declarations and providers (per module scope).'
  },
  {
    id: 4,
    text: 'Which NgModule property makes declarations available to other modules?',
    options: ['declarations', 'exports', 'imports', 'bootstrap'],
    correctIndex: 1,
    explanation: '"exports" re-exports declarations so that importing modules can use them.'
  },
  {
    id: 5,
    text: 'Which NgModule property registers dependency injection providers?',
    options: ['declarations', 'imports', 'providers', 'schemas'],
    correctIndex: 2,
    explanation: 'Providers under an NgModule register services for that module’s injector scope.'
  },
  {
    id: 6,
    text: 'Which NgModule property defines root components to bootstrap in a browser app (NgModule-based)?',
    options: ['bootstrap', 'entryComponents', 'schemas', 'id'],
    correctIndex: 0,
    explanation: '"bootstrap" lists components used as application entry points in NgModule-driven bootstraps.'
  },
  {
    id: 7,
    text: 'What is the typical role of AppModule in legacy Angular apps?',
    options: [
      'Defines the root NgModule with root injector, bootstrapping the root component',
      'Manages server logging',
      'Runs end-to-end tests',
      'Declares only pipes'
    ],
    correctIndex: 0,
    explanation: 'AppModule is the root module containing app-level declarations and bootstrap logic (legacy pattern).'
  },
  {
    id: 8,
    text: 'NgModule boundaries help with:',
    options: [
      'Controlling CSS cascade only',
      'Scoping declarations and DI providers, enabling feature/lazy modules',
      'Replacing all RxJS behavior',
      'Breaking routing'
    ],
    correctIndex: 1,
    explanation: 'Modules define compilation and injector scopes, often used to organize features and lazy load.'
  },
  {
    id: 9,
    text: 'Lazy loading with NgModules typically uses:',
    options: [
      'loadChildren in route configuration referencing a module',
      'loadComponent only',
      'provideRouter only',
      'No route configuration'
    ],
    correctIndex: 0,
    explanation: 'Lazy modules are loaded via loadChildren (() => import(...).then(m => m.FeatureModule)).'
  },
  {
    id: 10,
    text: 'NgModule vs standalone approach: a key difference is:',
    options: [
      'Standalone eliminates NgModule ceremony for components and providers',
      'Standalone disables DI',
      'NgModule disables signals',
      'Standalone forbids routing'
    ],
    correctIndex: 0,
    explanation: 'Standalone components/providers remove the need to declare/import via NgModule.'
  },

  // NgModule decorator config options
  {
    id: 11,
    text: 'The NgModule "schemas" property allows:',
    options: [
      'Declaring components for SSR',
      'Permitting non-Angular elements/attributes (e.g., CUSTOM_ELEMENTS_SCHEMA)',
      'Providing router configuration',
      'Registering HttpClient interceptors'
    ],
    correctIndex: 1,
    explanation: 'Schemas like CUSTOM_ELEMENTS_SCHEMA let you use custom elements without template errors.'
  },
  {
    id: 12,
    text: 'Which NgModule property historically defined components created dynamically?',
    options: ['entryComponents', 'id', 'schemas', 'declarations'],
    correctIndex: 0,
    explanation: 'entryComponents was used in older Angular to include dynamically created components; Ivy made this largely unnecessary.'
  },
  {
    id: 13,
    text: 'The NgModule "id" property primarily served to:',
    options: [
      'Uniquely identify a module (legacy usage)',
      'Provide a router prefix',
      'Register component styles',
      'Override DI tokens'
    ],
    correctIndex: 0,
    explanation: 'The id was rarely used; primarily for debugging/loader identities in legacy setups.'
  },
  {
    id: 14,
    text: 'Which NgModule property is used to share declarations to other NgModules?',
    options: ['exports', 'providers', 'imports', 'bootstrap'],
    correctIndex: 0,
    explanation: '"exports" makes declarations accessible to importing modules.'
  },
  {
    id: 15,
    text: 'Which NgModule property is required to use CommonModule features (e.g., *ngIf/*ngFor) inside your module’s components?',
    options: ['providers', 'imports: [CommonModule]', 'declarations', 'schemas'],
    correctIndex: 1,
    explanation: 'CommonModule provides common directives; import it to use them in declared components.'
  },
  {
    id: 16,
    text: 'To use Reactive Forms in an NgModule-based app, you:',
    options: [
      'Declare FormControl',
      'Import ReactiveFormsModule in the module’s imports',
      'Export FormsModule only',
      'Set schemas'
    ],
    correctIndex: 1,
    explanation: 'ReactiveFormsModule must be imported to access reactive form directives/services.'
  },
  {
    id: 17,
    text: 'NgModule providers scope:',
    options: [
      'Always global across all lazy modules',
      'Scoped to the module’s injector; lazy modules get their own injector scope',
      'Only local to components',
      'Only available in pipes'
    ],
    correctIndex: 1,
    explanation: 'Providers declared in a lazy module are scoped to that module’s injector.'
  },
  {
    id: 18,
    text: 'When exporting a component from an NgModule, consumers can use it if:',
    options: [
      'They import the module exporting it',
      'They declare the component again',
      'They set schemas',
      'They use bootstrap array'
    ],
    correctIndex: 0,
    explanation: 'Import the module that exports the component to use it in templates.'
  },
  {
    id: 19,
    text: 'The NgModule "bootstrap" array is typically used only in:',
    options: ['Root AppModule', 'Feature modules', 'Lazy modules', 'Any child module'],
    correctIndex: 0,
    explanation: 'Bootstrap is specific to the root module in NgModule-based apps.'
  },
  {
    id: 20,
    text: 'Which statement about NgModule "providers" is accurate?',
    options: [
      'Adding providers always creates multiple global instances',
      'Provided services are available in the module’s injector hierarchy',
      'Providers only work in standalone mode',
      'Providers declare components'
    ],
    correctIndex: 1,
    explanation: 'Providers register services in the DI system for the module’s injector.'
  },

  // Standalone components: concepts and usage
  {
    id: 21,
    text: 'A standalone component is:',
    options: [
      'A component declared inside an NgModule only',
      'A component that can be used without being declared in any NgModule',
      'A directive requiring NgModule',
      'A server-only component'
    ],
    correctIndex: 1,
    explanation: 'Standalone components do not require NgModule declaration and can be imported directly.'
  },
  {
    id: 22,
    text: 'How do you bootstrap a standalone root component?',
    options: [
      'Using AppModule.bootstrap',
      'Using bootstrapApplication(AppComponent)',
      'Using platformServer bootstrap',
      'Using RouterModule.forRoot'
    ],
    correctIndex: 1,
    explanation: 'bootstrapApplication from @angular/platform-browser starts a standalone app.'
  },
  {
    id: 23,
    text: 'Standalone components declare dependencies via:',
    options: [
      'NgModule imports array',
      'Component metadata "imports" array',
      'Global scripts',
      'entryComponents'
    ],
    correctIndex: 1,
    explanation: 'Standalone components use the "imports" array in @Component to bring in directives/pipes/components.'
  },
  {
    id: 24,
    text: 'Standalone provisioning for router and HttpClient uses:',
    options: [
      'RouterModule.forRoot and HttpClientModule',
      'provideRouter([...]) and provideHttpClient()',
      'NgModule bootstrap only',
      'entryComponents mapping'
    ],
    correctIndex: 1,
    explanation: 'Functional providers configure router and HttpClient in standalone apps.'
  },
  {
    id: 25,
    text: 'Which is an advantage of standalone components?',
    options: [
      'Heavier boilerplate',
      'Reduced ceremony (no NgModule declarations), easier lazy loading via loadComponent',
      'Requires NgModule for every feature',
      'No support for DI'
    ],
    correctIndex: 1,
    explanation: 'Standalone streamlines component setup and enables simpler lazy loading.'
  },
  {
    id: 26,
    text: 'To lazy load a standalone component in routing, use:',
    options: [
      'loadChildren(...) only',
      'loadComponent: () => import(...).then(m => m.FeatureComponent)',
      'RouterOutlet without config',
      'entryComponents array'
    ],
    correctIndex: 1,
    explanation: 'loadComponent provides route-level lazy loading of standalone components.'
  },
  {
    id: 27,
    text: 'Standalone components can import:',
    options: [
      'Other standalone components, directives, and pipes directly',
      'Only NgModules',
      'Only RouterModule',
      'Only CommonModule'
    ],
    correctIndex: 0,
    explanation: 'Use the "imports" metadata to compose standalone declarations.'
  },
  {
    id: 28,
    text: 'Standalone apps typically use which function to provide forms?',
    options: ['FormsModule.forRoot()', 'ReactiveFormsModule.forRoot()', 'provideForms()', 'entryForms()'],
    correctIndex: 2,
    explanation: 'provideForms registers both template-driven and reactive forms capabilities.'
  },
  {
    id: 29,
    text: 'Migrating from NgModules to standalone often involves:',
    options: [
      'Removing declarations and moving imports to standalone components',
      'Adding more NgModules',
      'Disabling routing entirely',
      'Replacing HttpClient with fetch only'
    ],
    correctIndex: 0,
    explanation: 'Standalone components specify imports directly and do not need module declarations.'
  },
  {
    id: 30,
    text: 'Standalone + control flow: Using @if/@for requires:',
    options: [
      'CommonModule import',
      'No specific import; control flow is built-in',
      'RouterModule always',
      'NgModule declarations'
    ],
    correctIndex: 1,
    explanation: 'New control flow blocks are built into Angular; no import required.'
  },

  // Nuances, comparisons, and best practices
  {
    id: 31,
    text: 'When should you still consider NgModules in modern Angular?',
    options: [
      'For organizing legacy apps or libraries still using NgModules',
      'Never under any circumstances',
      'Only for SSR',
      'Only for CLI analytics'
    ],
    correctIndex: 0,
    explanation: 'NgModules remain for legacy code and some libraries; new apps typically prefer standalone.'
  },
  {
    id: 32,
    text: 'In NgModule-based apps, feature modules:',
    options: [
      'Cannot be lazy loaded',
      'Can be lazy loaded to split bundles',
      'Disable DI',
      'Must re-declare root components'
    ],
    correctIndex: 1,
    explanation: 'Feature modules are commonly lazy loaded to improve performance.'
  },
  {
    id: 33,
    text: 'A component should be declared in exactly one NgModule to:',
    options: [
      'Prevent duplicate compilation scope conflicts',
      'Allow multiple root bootstraps',
      'Enable multiple DI providers',
      'Support SSR only'
    ],
    correctIndex: 0,
    explanation: 'Declaring in multiple modules leads to errors; share via exports.'
  },
  {
    id: 34,
    text: 'NgModule "exports" can include:',
    options: [
      'Components/directives/pipes declared in the module',
      'Random global scripts',
      'Bootstrap array',
      'entryComponents'
    ],
    correctIndex: 0,
    explanation: 'Export declarations to make them available to importing modules.'
  },
  {
    id: 35,
    text: 'Standalone apps typically use:',
    options: [
      'AppModule bootstrap',
      'bootstrapApplication(AppComponent) in main.ts',
      'RouterModule.bootstrap',
      'NgModule.forRoot'
    ],
    correctIndex: 1,
    explanation: 'Standalone bootstrap is done via bootstrapApplication.'
  },
  {
    id: 36,
    text: 'NgModule "providers" vs @Injectable({ providedIn: "root" }):',
    options: [
      'Both register services; providedIn:"root" enables tree shaking if unused',
      'Only NgModule providers work; providedIn is ignored',
      'providedIn disables lazy loading',
      'providers are deprecated'
    ],
    correctIndex: 0,
    explanation: 'providedIn is preferred for tree-shakeable DI; NgModule providers are still valid.'
  },
  {
    id: 37,
    text: 'To use CommonModule directives in standalone components (e.g., legacy *ngIf/*ngFor), you:',
    options: [
      'Must import CommonModule in the component imports',
      'Cannot use them in standalone',
      'Must declare them under declarations',
      'Use provideCommon()'
    ],
    correctIndex: 0,
    explanation: 'While new control flow is built-in, legacy directives require importing CommonModule.'
  },
  {
    id: 38,
    text: 'Router configuration in standalone apps is provided via:',
    options: ['RouterModule.forRoot()', 'provideRouter(routes)', 'NgModule bootstrap', 'entryComponents'],
    correctIndex: 1,
    explanation: 'provideRouter supplies routing in standalone setups.'
  },
  {
    id: 39,
    text: 'Using "schemas: [CUSTOM_ELEMENTS_SCHEMA]" in an NgModule allows:',
    options: [
      'Only Angular components',
      'Use of custom elements with unknown tags/attributes',
      'Disabling DI entirely',
      'Automatic SSR hydration'
    ],
    correctIndex: 1,
    explanation: 'Schemas enable usage of custom HTML elements without template validation errors.'
  },
  {
    id: 40,
    text: 'Standalone components support content projection via:',
    options: ['Only NgModules', 'ng-content in templates', 'entryComponents', 'routerLink only'],
    correctIndex: 1,
    explanation: 'Standalone retains all component features including content projection.'
  },
  {
    id: 41,
    text: 'NgModule "imports" do what?',
    options: [
      'Declare new components',
      'Bring in declarations/providers from other modules to current module scope',
      'Run unit tests',
      'Enable SSR hydration'
    ],
    correctIndex: 1,
    explanation: 'Imports merge exported declarations/providers into module’s compilation and injector contexts.'
  },
  {
    id: 42,
    text: 'Standalone providers are registered using:',
    options: ['NgModule.providers only', 'provideX() functions (e.g., provideRouter, provideHttpClient)', 'entryComponents', 'exports'],
    correctIndex: 1,
    explanation: 'Functional providers configure services in standalone mode.'
  },
  {
    id: 43,
    text: 'Which is true about bootstrap in standalone apps?',
    options: [
      'You list components in AppModule.bootstrap',
      'You call bootstrapApplication with the root component',
      'Bootstrap requires RouterModule',
      'Bootstrap requires NgModule'
    ],
    correctIndex: 1,
    explanation: 'bootstrapApplication is the entry point for standalone apps.'
  },
  {
    id: 44,
    text: 'NgModule "declarations" cannot include:',
    options: [
      'Components',
      'Directives',
      'Pipes',
      'Services'
    ],
    correctIndex: 3,
    explanation: 'Services are registered via providers or providedIn; not declared.'
  },
  {
    id: 45,
    text: 'Standalone components often simplify:',
    options: [
      'Lazy loading individual components via loadComponent',
      'Managing CSS globally',
      'Replacing DI',
      'Handling server requests directly'
    ],
    correctIndex: 0,
    explanation: 'loadComponent enables lazy routes without feature modules.'
  },
  {
    id: 46,
    text: 'NgModule "exports" can re-export modules to provide their directives. This is useful for:',
    options: [
      'Sharing CommonModule directives across features',
      'Registering providers only',
      'Bootstrapping child components',
      'Hydration'
    ],
    correctIndex: 0,
    explanation: 'Re-export commonly used modules like CommonModule, FormsModule to consumers.'
  },
  {
    id: 47,
    text: 'Standalone apps can provide forms by:',
    options: ['ReactiveFormsModule.forRoot()', 'FormsModule.forRoot()', 'provideForms()', 'bootstrapForms()'],
    correctIndex: 2,
    explanation: 'provideForms registers both template-driven and reactive forms capabilities.'
  },
  {
    id: 48,
    text: 'NgModule "providers" are applied:',
    options: [
      'Always globally',
      'To the module’s injector; lazy modules have separate injectors',
      'Only to pipes',
      'Only with AppModule'
    ],
    correctIndex: 1,
    explanation: 'Providers are scoped to the module injector boundary.'
  },
  {
    id: 49,
    text: 'Standalone vs NgModule for new apps:',
    options: [
      'Standalone is recommended for new apps due to reduced boilerplate and improved ergonomics',
      'NgModule is mandatory',
      'Standalone removes routing support',
      'Standalone requires entryComponents'
    ],
    correctIndex: 0,
    explanation: 'Angular recommends standalone for modern apps; NgModules remain for legacy.'
  },
  {
    id: 50,
    text: 'Summary: NgModule vs standalone best practice is to:',
    options: [
      'Use NgModule for legacy and libraries that need it; prefer standalone for new features and apps',
      'Always use NgModules only',
      'Always avoid NgModules and standalone',
      'Use standalone only for SSR'
    ],
    correctIndex: 0,
    explanation: 'Balance legacy/module-based code with new standalone APIs for modern development.'
  }
];