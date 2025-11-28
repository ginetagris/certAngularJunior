// Angular Overview Quiz (50 Multiple-Choice Questions)
// Covers: Architecture, Components, Templates, Standalone APIs, Signals, Change Detection,
// Control Flow (@if/@for/@switch/@defer), Dependency Injection, Routing, Forms (Reactive/Template),
// Lifecycle, SSR & Hydration, Performance, Testing, Internationalization (i18n), Accessibility (a11y),
// Security, Styling & View Encapsulation, Pipes & Directives, Content Projection, State Management,
// RxJS & Signals interplay, Observables vs Promises, Configuration.
// Each question: id, text, options, correctIndex (0-based), explanation.

export interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const OVERVIEW_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: 'Angular’s core architecture is primarily built around which concept?',
    options: ['MVC Controllers', 'Components with templates and metadata', 'Global scripts modifying DOM directly', 'jQuery-style selectors'],
    correctIndex: 1,
    explanation: 'Angular centers around Components (class + template + metadata) composing the UI.'
  },
  {
    id: 2,
    text: 'What does a standalone component eliminate the need for?',
    options: ['Templates', 'Dependency Injection', 'NgModule wrapper for declaration', 'Change detection'],
    correctIndex: 2,
    explanation: 'Standalone components remove the necessity of declaring them inside an NgModule.'
  },
  {
    id: 3,
    text: 'Which rendering strategy focuses on updating the view based on changes to data references?',
    options: ['OnPush change detection', 'Polling loops', 'Manual DOM diffing via user code', 'Global digest cycles like AngularJS'],
    correctIndex: 0,
    explanation: 'OnPush triggers updates mostly when @Input references or signals change (reference-based).'
  },
  {
    id: 4,
    text: 'Signals in Angular primarily provide what advantage over manual Observable subscriptions?',
    options: ['Automatic template reactivity without manual unsubscribe', 'Faster TypeScript compilation', 'Server-only execution', 'Removal of all RxJS operators'],
    correctIndex: 0,
    explanation: 'Signals integrate fine-grained reactivity that auto-updates templates and do not need manual unsubscribe.'
  },
  {
    id: 5,
    text: 'Which new template control flow constructs replace legacy *ngIf/*ngFor recommendations?',
    options: ['@when and @loop', '@if and @for', '@show and @repeat', '@cond and @list'],
    correctIndex: 1,
    explanation: '@if/@for/@switch/@defer are new control flow blocks.'
  },
  {
    id: 6,
    text: 'What is the purpose of @defer in templates?',
    options: ['Immediate synchronous rendering', 'Deferring or lazily loading template content based on triggers/heuristics', 'Declaring global styles', 'Encoding environment variables'],
    correctIndex: 1,
    explanation: '@defer delays the loading/rendering until a trigger or heuristic (e.g. viewport/idle) occurs.'
  },
  {
    id: 7,
    text: 'Dependency Injection in Angular resolves services primarily by:',
    options: ['Manual instantiation in templates', 'Hierarchical injectors and tokens', 'Global single window variable', 'Browser plugin hooks'],
    correctIndex: 1,
    explanation: 'Angular uses hierarchical injectors; tokens map to providers.'
  },
  {
    id: 8,
    text: 'A routing configuration in standalone mode is provided using:',
    options: ['RouterModule.forRoot()', 'provideRouter()', 'routeBootstrap()', 'initRoutes()'],
    correctIndex: 1,
    explanation: 'Standalone provisioning uses provideRouter([...]).'
  },
  {
    id: 9,
    text: 'Hydration in Angular aims to:',
    options: [
      'Convert Observables into Promises automatically',
      'Reuse server-rendered DOM and attach client behavior without full re-render',
      'Disable client-side routing',
      'Force all components to re-initialize twice'
    ],
    correctIndex: 1,
    explanation: 'Hydration connects existing server-rendered HTML with client logic efficiently.'
  },
  {
    id: 10,
    text: 'Content projection allows you to:',
    options: [
      'Inject services into global window scope',
      'Insert dynamic child content into a component via <ng-content>',
      'Replace change detection strategy mid-run',
      'Execute code in a worker thread automatically'
    ],
    correctIndex: 1,
    explanation: 'Projection uses <ng-content> to place host-provided content inside a component template.'
  },
  {
    id: 11,
    text: 'Reactive forms offer improved handling for:',
    options: ['Simple single-field forms only', 'Template-driven automatic animations', 'Complex dynamic validation and programmatic control', 'Avoiding TypeScript entirely'],
    correctIndex: 2,
    explanation: 'Reactive forms facilitate dynamic form structures, validation, and testability.'
  },
  {
    id: 12,
    text: 'Which lifecycle hook runs after Angular initializes component inputs?',
    options: ['ngOnChanges', 'ngOnInit', 'ngAfterViewInit', 'ngAfterContentChecked'],
    correctIndex: 1,
    explanation: 'ngOnInit runs once after the first ngOnChanges and input initialization.'
  },
  {
    id: 13,
    text: 'View encapsulation by default (Emulated) achieves:',
    options: [
      'Global style isolation via Shadow DOM always',
      'Scoping component styles by rewriting CSS selectors',
      'Blocking media queries',
      'Inlining templates into index.html'
    ],
    correctIndex: 1,
    explanation: 'Emulated encapsulation rewrites selectors to scope them to component host elements.'
  },
  {
    id: 14,
    text: 'A pure pipe is re-evaluated when:',
    options: ['Any change detection cycle runs', 'Input reference or primitive value changes', 'A global timer ticks', 'The user scrolls'],
    correctIndex: 1,
    explanation: 'Pure pipes depend on reference (for objects) or primitive changes.'
  },
  {
    id: 15,
    text: 'Signals differ from Observables because signals:',
    options: [
      'Can be read synchronously via a function call',
      'Always require async subscription',
      'Only exist server-side',
      'Do not support computed derivations'
    ],
    correctIndex: 0,
    explanation: 'Signals are synchronous getters; Observables are async streams.'
  },
  {
    id: 16,
    text: 'To convert an Observable into a signal you use:',
    options: ['toSignal()', 'signalFrom()', 'observableToSignal()', 'streamSignal()'],
    correctIndex: 0,
    explanation: 'Angular provides toSignal(observable, {initialValue}).'
  },
  {
    id: 17,
    text: 'OnPush strategy reduces change detection by focusing on:',
    options: ['DOM events only', 'Reference changes & explicit triggers (signals, events)', 'Global state diffing each millisecond', 'Random sampling'],
    correctIndex: 1,
    explanation: 'OnPush triggers on new references, events within component, or explicit marks.'
  },
  {
    id: 18,
    text: 'Standalone APIs simplify apps by removing:',
    options: ['Signals usage', 'NgModule ceremony (declarations/imports for components)', 'Component templates', 'Dependency injection'],
    correctIndex: 1,
    explanation: 'Standalone components and providers reduce reliance on NgModules.'
  },
  {
    id: 19,
    text: 'SSR (Server-Side Rendering) primarily improves:',
    options: ['Binary size only', 'First paint and SEO crawlability', 'Local storage performance', 'Service worker reliability'],
    correctIndex: 1,
    explanation: 'SSR enhances time-to-first-paint and search engine indexing.'
  },
  {
    id: 20,
    text: 'A functional route guard (Angular 21) is declared as:',
    options: [
      'function myGuard(): boolean {} without DI',
      'export const myGuard: CanActivateFn = () => inject(Auth).isLoggedIn();',
      'A class implementing OnPushGuard',
      'A pipe returning boolean'
    ],
    correctIndex: 1,
    explanation: 'Functional guard uses CanActivateFn and inject() for dependencies.'
  },
  {
    id: 21,
    text: 'Accessibility (a11y) best practice includes:',
    options: [
      'Relying only on color to convey meaning',
      'Providing ARIA attributes and semantic HTML for screen readers',
      'Inlining all CSS',
      'Disabling keyboard navigation'
    ],
    correctIndex: 1,
    explanation: 'Proper a11y requires semantics, ARIA where needed, and keyboard support.'
  },
  {
    id: 22,
    text: 'Internationalization (i18n) extraction command is:',
    options: ['ng i18n', 'ng extract-i18n', 'ng locale-export', 'ng build-i18n'],
    correctIndex: 1,
    explanation: 'The CLI command ng extract-i18n generates translation source.'
  },
  {
    id: 23,
    text: 'Lazy loading routes helps performance by:',
    options: [
      'Increasing initial bundle size',
      'Loading feature code only when needed',
      'Disabling hydration',
      'Forcing full page reloads'
    ],
    correctIndex: 1,
    explanation: 'Lazy loading splits bundles to defer heavy code until route activation.'
  },
  {
    id: 24,
    text: 'A structural directive fundamentally:',
    options: [
      'Changes component change detection mode',
      'Alters DOM layout by adding/removing host template fragments',
      'Provides HTTP interception',
      'Stores global state'
    ],
    correctIndex: 1,
    explanation: 'Structural directives control insertion/removal of template parts (e.g., @if/@for, *ngIf).'
  },
  {
    id: 25,
    text: 'Content projection with multiple slots uses:',
    options: [
      '<project-slot>',
      'Select attributes on <ng-content select="...">',
      'Special @slot decorator',
      'RouterOutlet nesting'
    ],
    correctIndex: 1,
    explanation: 'Multiple projection slots rely on <ng-content select="css-selector">.'
  },
  {
    id: 26,
    text: 'Security against XSS in templates is achieved mainly by:',
    options: [
      'Automatic HTML escaping with interpolation/contextual sanitization',
      'Turning off change detection',
      'Blocking all scripts including Angular internals',
      'Manual string concatenation'
    ],
    correctIndex: 0,
    explanation: 'Angular sanitizes and escapes potentially dangerous values in most bindings.'
  },
  {
    id: 27,
    text: 'When integrating Observables with signals, a common pattern is:',
    options: [
      'Replacing all Observables with signals automatically',
      'Using toSignal() for UI consumption of stream data',
      'Subscribing in template directly',
      'Polling Observables every second'
    ],
    correctIndex: 1,
    explanation: 'toSignal converts Observables to reactive signals feeding templates.'
  },
  {
    id: 28,
    text: 'Primary benefit of computed signals:',
    options: [
      'They fetch from backend automatically',
      'Derive new values from other signals efficiently and memoize recalculations',
      'Invalidate dependency injection',
      'Disable lazy loading'
    ],
    correctIndex: 1,
    explanation: 'Computed signals recompute when dependencies change.'
  },
  {
    id: 29,
    text: 'RouterLink in a template provides:',
    options: [
      'Full page reload navigation',
      'Client-side navigation preserving state',
      'Automatic database synchronization',
      'Disables hydration features'
    ],
    correctIndex: 1,
    explanation: 'RouterLink enables SPA client-side navigation without full reload.'
  },
  {
    id: 30,
    text: 'ViewChild allows access to:',
    options: [
      'DI tokens only',
      'A child component/directive/native element instance after view init',
      'Global module metadata',
      'Server logs'
    ],
    correctIndex: 1,
    explanation: 'ViewChild queries the rendered view structure for target references.'
  },
  {
    id: 31,
    text: 'A pipe transforms:',
    options: [
      'Component class into directive',
      'Input data for display formatting in templates',
      'HTTP requests into WebSockets',
      'Signals into Observables only'
    ],
    correctIndex: 1,
    explanation: 'Pipes transform values in template expressions (e.g., date, async).'
  },
  {
    id: 32,
    text: 'Async pipe primarily:',
    options: [
      'Adds manual unsubscribe requirement',
      'Subscribes to Observable/Promise and updates template, auto-unsubscribes on destroy',
      'Blocks change detection',
      'Only works with signals'
    ],
    correctIndex: 1,
    explanation: 'Async pipe handles subscription lifecycle automatically.'
  },
  {
    id: 33,
    text: 'ChangeDetectionStrategy.Default means:',
    options: [
      'Only signals trigger updates',
      'Angular runs change detection for this component each parent cycle',
      'Never runs change detection automatically',
      'Requires manual calls exclusively'
    ],
    correctIndex: 1,
    explanation: 'Default strategy checks component each change detection pass.'
  },
  {
    id: 34,
    text: 'SSR combined with hydration prevents:',
    options: [
      'Styles loading',
      'Duplicate DOM creation on client for existing server HTML',
      'Routing from working',
      'Signals from executing'
    ],
    correctIndex: 1,
    explanation: 'Hydration reuses DOM instead of re-rendering duplicates.'
  },
  {
    id: 35,
    text: 'Template-driven forms rely on:',
    options: [
      'Explicit FormControl instantiation in TS only',
      'Directives like ngModel and implicit form model construction',
      'Signals exclusively',
      'Router events'
    ],
    correctIndex: 1,
    explanation: 'ngModel and form directives build form model behind the scenes.'
  },
  {
    id: 36,
    text: 'Providing a service via @Injectable({ providedIn: "root" }) ensures:',
    options: [
      'A new instance per component',
      'Singleton instance in application (tree-shakeable if unused)',
      'Automatic state persistence to disk',
      'No need for dependency injection'
    ],
    correctIndex: 1,
    explanation: 'Root provision creates a single instance and allows tree shaking when not referenced.'
  },
  {
    id: 37,
    text: 'Route parameters are accessed reactively using:',
    options: [
      'ActivatedRoute.paramMap observable',
      'location.hash directly',
      'Global querySelector',
      'Manual DOM reads'
    ],
    correctIndex: 0,
    explanation: 'paramMap provides reactive access to dynamic route segments.'
  },
  {
    id: 38,
    text: 'Performance tuning for large lists often includes:',
    options: [
      'Removing OnPush strategy',
      'Using track expressions (trackBy / track in @for)',
      'Polling for changes every millisecond',
      'Embedding entire list in one giant pipe'
    ],
    correctIndex: 1,
    explanation: 'Tracking stable identifiers prevents unnecessary DOM re-creation.'
  },
  {
    id: 39,
    text: 'Testing a component ideally focuses on:',
    options: [
      'Implementation details only',
      'Public API (inputs/outputs/template behavior)',
      'Server internal logs',
      'Network architecture'
    ],
    correctIndex: 1,
    explanation: 'Testing should emphasize observable behavior (API, template changes).'
  },
  {
    id: 40,
    text: 'The bootstrapApplication() function allows:',
    options: [
      'Multiple root components by default without configuration',
      'Starting the app with a standalone root component',
      'Disabling DI entirely',
      'Automatic code rewriting to modules'
    ],
    correctIndex: 1,
    explanation: 'bootstrapApplication takes a standalone component as the root.'
  },
  {
    id: 41,
    text: 'Signals encourage patterns of:',
    options: [
      'Push-based reactivity with explicit read tracking',
      'Random interval polling on state',
      'Global mutable singletons without dependencies',
      'Blocking DI usage'
    ],
    correctIndex: 0,
    explanation: 'Signals track reads and re-compute when dependencies change.'
  },
  {
    id: 42,
    text: 'Functional interceptors modify:',
    options: [
      'Template HTML only',
      'HttpRequests/HttpResponses pipeline programmatically',
      'RouterLink directives',
      'Global webpack config'
    ],
    correctIndex: 1,
    explanation: 'Interceptors let you transform or observe HTTP traffic.'
  },
  {
    id: 43,
    text: 'Providing forms in standalone setup uses:',
    options: [
      'FormsModule only',
      'ReactiveFormsModule only',
      'provideForms() for both APIs',
      'No support without NgModule'
    ],
    correctIndex: 2,
    explanation: 'provideForms() registers both template-driven and reactive forms capability.'
  },
  {
    id: 44,
    text: 'A multi-slot projection fails when:',
    options: [
      'Selectors overlap ambiguously among <ng-content>',
      'There is only one <ng-content>',
      'Components are standalone',
      'Change detection is OnPush'
    ],
    correctIndex: 0,
    explanation: 'Overlapping selectors cause ambiguity in projected content resolution.'
  },
  {
    id: 45,
    text: 'Routing with lazy components can leverage:',
    options: [
      'loadComponent(...) in route definition',
      'Direct template <component-lazy>',
      'XHR injection manually',
      'Global script tag ordering'
    ],
    correctIndex: 0,
    explanation: 'loadComponent enables dynamic code-splitting for standalone components.'
  },
  {
    id: 46,
    text: 'Async pipe unsubscribes when:',
    options: [
      'Component is destroyed',
      'User clicks manually',
      'A global timeout finishes',
      'Hydration starts'
    ],
    correctIndex: 0,
    explanation: 'Lifecycle-managed unsubscription prevents memory leaks.'
  },
  {
    id: 47,
    text: 'Change detection can be manually triggered via:',
    options: [
      'ChangeDetectorRef.markForCheck() or signals updates',
      'Editing index.html directly',
      'Reloading the browser only',
      'Using console.log'
    ],
    correctIndex: 0,
    explanation: 'markForCheck and reactive triggers (signals) mark components for checking.'
  },
  {
    id: 48,
    text: 'State management beyond simple component signals may use:',
    options: [
      'Manual DOM queries off-screen',
      'A combination of signals, RxJS streams, or libraries (e.g., NgRx, Akita)',
      'Random global variables',
      'Disabling DI'
    ],
    correctIndex: 1,
    explanation: 'Complex state often combines signals or Observables with dedicated libraries.'
  },
  {
    id: 49,
    text: 'Security best practices in Angular forms include:',
    options: [
      'Trusting all HTML from user input',
      'Using built-in sanitization and avoiding direct innerHTML unless necessary',
      'Extracting cookies into templates directly',
      'Disabling normalization'
    ],
    correctIndex: 1,
    explanation: 'Sanitize or escape user input; avoid unsanitized innerHTML usage.'
  },
  {
    id: 50,
    text: 'The main advantage of using @if/@for over legacy *ngIf/*ngFor is:',
    options: [
      'They require NgModules again',
      'Improved ergonomics, performance hints, and unified control flow syntax',
      'They disable change detection',
      'They remove template parsing'
    ],
    correctIndex: 1,
    explanation: '@if/@for provide a modern, more explicit template control flow with performance benefits.'
  }
];