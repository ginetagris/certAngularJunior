export interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number; // 0-based
  explanation: string;
  code?: string;
}

export const DCS_QUESTIONS: QuizQuestion[] = [
  // Directives vs Components (decision)
  {
    id: 1,
    text: 'When should you choose a component over a directive?',
    options: [
      'When you need to modify attributes without a template',
      'When you need a view (template), styles, and encapsulate UI',
      'When you want to intercept HTTP calls',
      'When you only need to manipulate event listeners'
    ],
    correctIndex: 1,
    explanation: 'Components are directives with templates and styles, suited for UI composition.'
  },
  {
    id: 2,
    text: 'A structural directive typically:',
    options: [
      'Adds/removes host template blocks from the DOM',
      'Defines a full component view',
      'Configures DI scope globally',
      'Creates pipes at runtime'
    ],
    correctIndex: 0,
    explanation: 'Structural directives control insertion/removal of template fragments (e.g., @if/@for, *ngIf/*ngFor).'
  },
  {
    id: 3,
    text: 'Use an attribute directive when you need to:',
    options: [
      'Render a routed view',
      'Conditionally load content lazily',
      'Alter appearance/behavior of an existing element without adding a template',
      'Configure forms providers'
    ],
    correctIndex: 2,
    explanation: 'Attribute directives change behavior or styling of existing elements.'
  },
  {
    id: 4,
    text: 'A component is best suited for:',
    options: [
      'Lightweight DOM tweaks across many elements',
      'Cross-cutting concerns like logging',
      'Reusable UI blocks with inputs/outputs and a dedicated template',
      'Replacing the router'
    ],
    correctIndex: 2,
    explanation: 'Components encapsulate UI with inputs/outputs and composition via templates.'
  },
  {
    id: 5,
    text: 'Deciding between directive and component: choose directive if:',
    options: [
      'You need a dedicated HTML view',
      'You need to style the host element based on state without a new template',
      'You need routing support',
      'You need HTTP integration'
    ],
    correctIndex: 1,
    explanation: 'Attribute directives are ideal for host styling/behavior tweaks.'
  },
  {
    id: 6,
    text: 'A good use case for a structural directive is:',
    options: [
      'Formatting dates',
      'Conditionally rendering content (@if/*ngIf) or iterating lists (@for/*ngFor)',
      'Registering global polyfills',
      'Lazy loading CSS'
    ],
    correctIndex: 1,
    explanation: 'Structural directives control template flow (conditionals, loops).'
  },
  {
    id: 7,
    text: 'Choose a component over a directive when:',
    options: [
      'You need hydrating server-rendered HTML',
      'You require content projection with <ng-content>',
      'You need to intercept CSS parsing',
      'You only need to toggle a class on hover'
    ],
    correctIndex: 1,
    explanation: 'Components support templates, content projection, styles, and rich UI composition.'
  },
  {
    id: 8,
    text: 'Attribute directives commonly use which pattern?',
    options: [
      'Host bindings and host listeners',
      'Standalone bootstrapApplication',
      'provideRouter',
      'HttpInterceptor'
    ],
    correctIndex: 0,
    explanation: 'HostBinding/HostListener are common to update classes/styles and listen to events.'
  },
  {
    id: 9,
    text: 'If your UI block needs lifecycle hooks and view encapsulation:',
    options: [
      'Write a pipe',
      'Write a component',
      'Write a structural directive',
      'Write a service'
    ],
    correctIndex: 1,
    explanation: 'Components provide lifecycle hooks (OnInit/AfterViewInit/etc.) and encapsulated styles.'
  },
  {
    id: 10,
    text: 'Directives without templates are preferred when:',
    options: [
      'You need a multi-slot content projection',
      'You need to add/remove dynamic child components',
      'You simply modify existing DOM element behavior or classes',
      'You implement route outlets'
    ],
    correctIndex: 2,
    explanation: 'Attribute directives are perfect for modifying host element behavior.'
  },

  // Custom Pipes
  {
    id: 11,
    text: 'A custom pipe mainly:',
    options: [
      'Transforms input data for display in templates',
      'Manipulates DOM directly',
      'Handles routing events',
      'Provides a standalone root bootstrap'
    ],
    correctIndex: 0,
    explanation: 'Pipes are for formatting data (e.g., date, currency).'
  },
  {
    id: 12,
    text: 'A pure pipe executes when:',
    options: [
      'Any change detection cycle runs',
      'Its input primitive value or object reference changes',
      'User triggers a click',
      'Hydration starts'
    ],
    correctIndex: 1,
    explanation: 'Pure pipes cache and re-run only on meaningful input changes.'
  },
  {
    id: 13,
    text: 'To create a standalone pipe named Trim:',
    options: [
      'ng generate pipe trim --standalone',
      'ng pipe --standalone trim',
      'ng generate standalone-pipe trim',
      'ng generate pipe --no-module trim'
    ],
    correctIndex: 0,
    explanation: 'Use the pipe schematic with --standalone.'
  },
  {
    id: 14,
    text: 'A pipe should be used instead of a directive when:',
    options: [
      'You need to change host element classes',
      'You need to format values inline (e.g., uppercase, date)',
      'You need to conditionally add/remove templates',
      'You need lazy loaded components'
    ],
    correctIndex: 1,
    explanation: 'Pipes apply transformations to values in template expressions.'
  },
  {
    id: 15,
    text: 'An impure pipe runs:',
    options: [
      'Only when inputs change',
      'Every change detection cycle',
      'Only once on init',
      'Never in OnPush'
    ],
    correctIndex: 1,
    explanation: 'Impure pipes run on every CD, so use sparingly due to performance.'
  },
  {
    id: 16,
    text: 'Pipes should avoid:',
    options: [
      'Heavy side-effects or asynchronous subscriptions',
      'Formatting strings',
      'Mapping arrays',
      'Using pure functions'
    ],
    correctIndex: 0,
    explanation: 'Pipes should be pure and fast; avoid side-effects or long async work.'
  },
  {
    id: 17,
    text: 'Pipe parameters are passed:',
    options: [
      'As route params',
      'As additional colon-separated arguments in the template',
      'As service injections',
      'As CLI config'
    ],
    correctIndex: 1,
    explanation: 'Template: {{ value | myPipe:arg1:arg2 }} → transform(value, arg1, arg2).'
  },
  {
    id: 18,
    text: 'A good custom pipe example is:',
    options: [
      'Attach a hover class',
      'Fetch HTTP data',
      'Format phone numbers or truncate text',
      'Add lazy routes'
    ],
    correctIndex: 2,
    explanation: 'Data formatting in display contexts suits custom pipes.'
  },
  {
    id: 19,
    text: 'Pipes vs. components: prefer a pipe when:',
    options: [
      'You need markup, inputs/outputs, and child composition',
      'You need a reusable value transformer in templates',
      'You need event listening on the host element',
      'You need service provisioning'
    ],
    correctIndex: 1,
    explanation: 'Pipes are small transformer utilities for template values.'
  },
  {
    id: 20,
    text: 'Async operations in pipes should generally be avoided because:',
    options: [
      'Pipes run in Node.js only',
      'They complicate lifecycle and performance; prefer async pipe or component logic',
      'They cannot import rxjs',
      'They break DI'
    ],
    correctIndex: 1,
    explanation: 'Use async pipe or component/service for async streams instead.'
  },

  // Services (when to use)
  {
    id: 21,
    text: 'Use a service when you need to:',
    options: [
      'Define a template and styles',
      'Share state or logic across multiple components',
      'Add/remove DOM nodes',
      'Provide a pure value formatter'
    ],
    correctIndex: 1,
    explanation: 'Services encapsulate shared logic/state and are injectable.'
  },
  {
    id: 22,
    text: 'providedIn: "root" in @Injectable means:',
    options: [
      'A new instance per component',
      'App-wide singleton (tree-shakeable if unused)',
      'Only available in tests',
      'Per-route instance'
    ],
    correctIndex: 1,
    explanation: 'Root provision ensures a single shared instance across the app.'
  },
  {
    id: 23,
    text: 'Services are the right place for:',
    options: [
      'Direct template computations',
      'View/layout concerns',
      'Business logic, HTTP calls, caching, and orchestration',
      'Static CSS configuration'
    ],
    correctIndex: 2,
    explanation: 'Services handle business logic, data access, and coordination.'
  },
  {
    id: 24,
    text: 'To isolate service instances per lazy-loaded feature, use:',
    options: [
      'providedIn: "any"',
      'providedIn: "root"',
      'provideHttpClient()',
      'RouterOutlet providers'
    ],
    correctIndex: 0,
    explanation: 'providedIn: "any" creates a new instance per injector (e.g., lazy feature).'
  },
  {
    id: 25,
    text: 'If a service is not referenced anywhere and providedIn: "root":',
    options: [
      'It always ships in the bundle',
      'It can be tree-shaken out',
      'It breaks compilation',
      'It becomes provided per component'
    ],
    correctIndex: 1,
    explanation: 'Unused root services are removable by tree shaking.'
  },
  {
    id: 26,
    text: 'Use a service over a component/directive when:',
    options: [
      'You need a reusableformatter in templates',
      'You need to share and persist data across routes/components',
      'You need conditional DOM toggling',
      'You need to write a pure pipe'
    ],
    correctIndex: 1,
    explanation: 'Shared state/services provide cross-component data and logic.'
  },
  {
    id: 27,
    text: 'Functional interceptors and guards often live in:',
    options: [
      'Components',
      'Services or standalone functions using inject()',
      'Pipes',
      'Templates'
    ],
    correctIndex: 1,
    explanation: 'They are implemented as functions and can inject services using inject().'
  },
  {
    id: 28,
    text: 'Testing services should focus on:',
    options: [
      'Global DOM layout',
      'Public API behavior (methods/observables) with isolated dependencies or mocks',
      'Template projection',
      'SSR hydration events'
    ],
    correctIndex: 1,
    explanation: 'Service tests verify public methods/streams; mock collaborators.'
  },
  {
    id: 29,
    text: 'A good candidate to move to a service is:',
    options: [
      'A button’s CSS hover effect',
      'Reusable data fetch + caching + transformation logic used by multiple components',
      'One-off template text uppercase',
      'A router link'
    ],
    correctIndex: 1,
    explanation: 'Cross-cutting data access and caching belong in services.'
  },
  {
    id: 30,
    text: 'Services support DI, meaning they can:',
    options: [
      'Inject components and templates directly',
      'Receive other services/tokens via constructor or inject()',
      'Modify angular.json',
      'Register pipes automatically'
    ],
    correctIndex: 1,
    explanation: 'Services can depend on other services via DI.'
  },

  // Mixed scenarios & decisions
  {
    id: 31,
    text: 'You need to toggle a CSS class based on a condition on many elements. Use:',
    options: [
      'A standalone component',
      'An attribute directive with @HostBinding',
      'A pipe',
      'A service'
    ],
    correctIndex: 1,
    explanation: 'Attribute directive is ideal for host class toggling.'
  },
  {
    id: 32,
    text: 'You need a reusable value formatter for multiple templates. Use:',
    options: [
      'A service',
      'A pipe',
      'A directive',
      'A component'
    ],
    correctIndex: 1,
    explanation: 'Pipes are ideal for value formatting across templates.'
  },
  {
    id: 33,
    text: 'You need to render a card with header/body/footer, accept inputs, and emit events. Use:',
    options: [
      'A pipe',
      'A directive',
      'A component',
      'A service'
    ],
    correctIndex: 2,
    explanation: 'Components encapsulate UI + inputs/outputs.'
  },
  {
    id: 34,
    text: 'You need to centralize authentication state and expose observables for login/logout. Use:',
    options: [
      'A component with OnPush',
      'An attribute directive',
      'A service with providedIn: "root"',
      'A pipe'
    ],
    correctIndex: 2,
    explanation: 'Authentication belongs to a service with DI and shared state.'
  },
  {
    id: 35,
    text: 'A structural directive @for or *ngFor is preferable over manual loops because:',
    options: [
      'It’s slower but simpler',
      'It manages DOM creation efficiently with tracking keys',
      'It disables change detection',
      'It forces server-side rendering'
    ],
    correctIndex: 1,
    explanation: 'Tracking and template rendering is handled efficiently by Angular.'
  },
  {
    id: 36,
    text: 'A custom pipe should be marked impure only when:',
    options: [
      'You want it to run every change detection even without input changes',
      'You need lazy loading',
      'You want SSR hydration',
      'You want to load components dynamically'
    ],
    correctIndex: 0,
    explanation: 'Impure pipes run each CD cycle; use only if strictly necessary.'
  },
  {
    id: 37,
    text: 'Prefer a service for HTTP orchestration because:',
    options: [
      'Components cannot import HttpClient',
      'Services encapsulate data access, error handling, and reuse across components',
      'Directives auto-handle caching',
      'Pipes support async HTTP calls better'
    ],
    correctIndex: 1,
    explanation: 'Services are the right layer for data fetching and orchestration.'
  },
  {
    id: 38,
    text: 'An attribute directive can use HostListener to:',
    options: [
      'Provide RouterOutlet',
      'Handle host events (e.g., mouseenter) and update HostBinding state',
      'Fetch translations',
      'Create lazy chunks'
    ],
    correctIndex: 1,
    explanation: 'HostListener handles events on the host element.'
  },
  {
    id: 39,
    text: 'Pipes are best for:',
    options: [
      'Modifying DOM structure',
      'Declarative value transforms (e.g., formatting) in templates',
      'App-wide singletons',
      'Routing outlet injection'
    ],
    correctIndex: 1,
    explanation: 'They transform values in template expressions.'
  },
  {
    id: 40,
    text: 'To share state only within a lazy feature, choose providedIn:',
    options: ['"root"', '"any"', '"platform"', '"component"'],
    correctIndex: 1,
    explanation: 'providedIn: "any" scopes to the current injector (e.g., lazy feature).'
  },
  {
    id: 41,
    text: 'A directive vs a component: choose component if you need:',
    options: [
      'Template + content projection + styles + inputs/outputs',
      'To toggle class on host',
      'To transform values (uppercase)',
      'To configure HttpClient interceptors'
    ],
    correctIndex: 0,
    explanation: 'All these features point to a component.'
  },
  {
    id: 42,
    text: 'A pure pipe’s performance guideline is:',
    options: [
      'Perform heavy network calls inside transform',
      'Keep transforms fast and side-effect free',
      'Always mark as impure',
      'Trigger change detection manually'
    ],
    correctIndex: 1,
    explanation: 'Pipes should be pure and fast for efficient CD.'
  },
  {
    id: 43,
    text: 'A service with signals can:',
    options: [
      'Expose signal-based state for components to read reactively',
      'Replace Router entirely',
      'Disable DI',
      'Automatically format values like pipes'
    ],
    correctIndex: 0,
    explanation: 'Services can maintain signal state consumed by components.'
  },
  {
    id: 44,
    text: 'Use a directive when:',
    options: [
      'You need routing navigation',
      'You need to attach behavior to existing elements without a new template',
      'You need HTTP',
      'You need i18n extraction'
    ],
    correctIndex: 1,
    explanation: 'Directives extend behavior of host elements.'
  },
  {
    id: 45,
    text: 'A pipe is not appropriate when:',
    options: [
      'You need to format currency',
      'You need complex interaction UI',
      'You need to format dates',
      'You need to truncate strings'
    ],
    correctIndex: 1,
    explanation: 'Complex UI belongs to components.'
  },
  {
    id: 46,
    text: 'Services are appropriate for:',
    options: [
      'Injecting and coordinating multiple data sources and caching results',
      'Rendering routed views',
      'Conditionally inserting templates',
      'Formatting display values inline'
    ],
    correctIndex: 0,
    explanation: 'Services handle coordination and caching.'
  },
  {
    id: 47,
    text: 'Directives vs components: choose directive if the solution is:',
    options: [
      'Purely behavioral augmentation of an element',
      'A UI block with slots',
      'Value transform inside template',
      'Global singleton'
    ],
    correctIndex: 0,
    explanation: 'Directive augments host behavior only.'
  },
  {
    id: 48,
    text: 'Custom pipes commonly:',
    options: [
      'Return formatted strings or transformed arrays',
      'Return HttpResponse objects',
      'Insert <ng-content> blocks',
      'ProvideRouter configuration'
    ],
    correctIndex: 0,
    explanation: 'Pipes return transformed values for templates.'
  },
  {
    id: 49,
    text: 'A service with providedIn: "root":',
    options: [
      'Is always bundled even if unused',
      'Can be tree-shaken out if never referenced',
      'Creates separate instances per component',
      'Blocks lazy loading'
    ],
    correctIndex: 1,
    explanation: 'Tree-shaking removes unused providers.'
  },
  {
    id: 50,
    text: 'Summary guideline: components vs directives vs pipes vs services:',
    options: [
      'Use components for UI; directives for behavior; pipes for formatting; services for shared logic/data',
      'Use directives for UI; components for data; pipes for DOM; services for CSS',
      'Use pipes for UI; components for formatting; directives for DI; services for routing',
      'Use services for DOM; components for HTTP; directives for i18n; pipes for state'
    ],
    correctIndex: 0,
    explanation: 'This is the canonical separation of concerns in Angular.'
  }
];