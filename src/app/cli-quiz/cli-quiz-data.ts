import { signal } from '@angular/core';

export interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number; // 0-based
  explanation: string;
}

// Angular CLI Quiz Questions (50)
export const CLI_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: 'What is the primary purpose of the Angular CLI?',
    options: [
      'Replace the browser’s JavaScript engine',
      'Automate common Angular development tasks (scaffold, build, test)',
      'Provide a backend API server',
      'Compile TypeScript directly to Java bytecode'
    ],
    correctIndex: 1,
    explanation: 'The CLI streamlines development: project scaffolding, building, testing, and optimization.'
  },
  {
    id: 2,
    text: 'Which command creates a new Angular workspace and initial application (standalone, routing enabled, SCSS)?',
    options: [
      'ng init app --routing --scss',
      'ng new app --standalone --routing --style=scss',
      'ng generate app --standalone --routing --style=scss',
      'ng create app --routing --style=scss'
    ],
    correctIndex: 1,
    explanation: '`ng new` is used. Flags: --standalone, --routing, --style=scss configure the initial setup.'
  },
  {
    id: 3,
    text: 'What file defines the workspace configuration (projects, build targets, assets, budgets)?',
    options: ['angular.config.json', 'angular.workspace.json', 'angular.json', 'workspace.json'],
    correctIndex: 2,
    explanation: 'angular.json stores workspace-level config including build targets and project definitions.'
  },
  {
    id: 4,
    text: 'Which command shows the Angular, CLI, and dependency versions?',
    options: ['ng info', 'ng version', 'ng about', 'ng diagnostics'],
    correctIndex: 1,
    explanation: '`ng version` displays versions of Angular packages and CLI.'
  },
  {
    id: 5,
    text: 'What flag skips generating test files when creating a new project?',
    options: ['--no-spec', '--skip-tests', '--omit-test-files', '--disable-tests'],
    correctIndex: 1,
    explanation: '`--skip-tests` prevents creation of spec files for initial scaffolding.'
  },
  {
    id: 6,
    text: 'Which command serves the application locally with live reload?',
    options: ['ng run', 'ng serve', 'ng host', 'ng local'],
    correctIndex: 1,
    explanation: '`ng serve` builds in memory and launches the dev server with live reload.'
  },
  {
    id: 7,
    text: 'How do you change the dev server port to 4300?',
    options: ['ng serve --port=4300', 'ng serve -p4300', 'ng serve --httpPort 4300', 'ng run serve --port 4300'],
    correctIndex: 0,
    explanation: '`--port=<number>` sets the dev server port (e.g., 4300).'
  },
  {
    id: 8,
    text: 'What is the recommended way to produce an optimized production build?',
    options: [
      'ng build --prod (legacy)',
      'ng build --optimize=true',
      'ng build --configuration production',
      'ng build --release=1'
    ],
    correctIndex: 2,
    explanation: 'Use named configurations. `production` enables optimization settings.'
  },
  {
    id: 9,
    text: 'Where does the Angular CLI place build output by default?',
    options: ['/public', '/dist/<project-name>', '/out', '/build'],
    correctIndex: 1,
    explanation: 'Default output path is /dist/<project-name>. Configurable in angular.json.'
  },
  {
    id: 10,
    text: 'Which file replacement mechanism switches environment files for production?',
    options: [
      'Automatic detection of environment.prod.ts without config',
      '"fileReplacements" in angular.json under the production configuration',
      'Manually adding a Webpack plugin',
      'Using ng replace --env=prod'
    ],
    correctIndex: 1,
    explanation: 'Define fileReplacements in the production configuration to swap environment files.'
  },
  {
    id: 11,
    text: 'Which command generates a new standalone component named Header?',
    options: [
      'ng generate component header --standalone',
      'ng g component header --no-module',
      'ng g component header --skip-module',
      'ng g standalone header'
    ],
    correctIndex: 0,
    explanation: 'Use `--standalone` with component schematic.'
  },
  {
    id: 12,
    text: 'How do you generate a service provided in root by default?',
    options: [
      'ng generate service user --root',
      'ng generate service user (CLI adds providedIn: "root")',
      'ng generate inject user',
      'ng service user --provided=root'
    ],
    correctIndex: 1,
    explanation: 'Service schematic sets providedIn: "root" automatically unless overridden.'
  },
  {
    id: 13,
    text: 'Which command generates a route guard?',
    options: ['ng generate guard auth', 'ng generate routeguard auth', 'ng generate security auth', 'ng guard auth'],
    correctIndex: 0,
    explanation: 'Guard schematic invoked by `ng generate guard <name>`.'
  },
  {
    id: 14,
    text: 'What flag can add routing when generating a feature standalone component?',
    options: [
      '--route-add',
      '--add-routing',
      'No direct flag; define routes manually or use dedicated route schematics',
      '--with-router'
    ],
    correctIndex: 2,
    explanation: 'Standalone component generation does not auto-wire routes; you configure routing separately.'
  },
  {
    id: 15,
    text: 'How do you list available schematics (generators)?',
    options: ['ng schematics list', 'ng generate --help', 'ng help generate', 'ng help'],
    correctIndex: 3,
    explanation: '`ng help` gives general help including command groups; detailed flags via `ng generate --help`.'
  },
  {
    id: 16,
    text: 'Which command runs unit tests (Karma by default)?',
    options: ['ng test', 'ng run tests', 'ng unit', 'ng check'],
    correctIndex: 0,
    explanation: '`ng test` triggers the test builder for the project.'
  },
  {
    id: 17,
    text: 'How to run tests with continuous watching disabled (single run)?',
    options: ['ng test --single-run', 'ng test --watch=false', 'ng test --no-loop', 'ng test --once'],
    correctIndex: 1,
    explanation: '`--watch=false` executes tests once and exits.'
  },
  {
    id: 18,
    text: 'Which command updates Angular dependencies to the latest compatible versions?',
    options: ['ng upgrade', 'ng update', 'ng refresh', 'ng migrate'],
    correctIndex: 1,
    explanation: '`ng update` analyzes and applies updates with migration schematics.'
  },
  {
    id: 19,
    text: 'How do you see what updates are available without applying them?',
    options: [
      'ng update --info',
      'ng update --dry-run',
      'ng update --check',
      'ng update (lists available updates)'
    ],
    correctIndex: 3,
    explanation: '`ng update` shows available updates. Dry-run simulates applying them.'
  },
  {
    id: 20,
    text: 'Which command adds an external package and runs its schematic (e.g., Angular Material)?',
    options: ['ng install @angular/material', 'ng add @angular/material', 'ng include @angular/material', 'ng pack @angular/material'],
    correctIndex: 1,
    explanation: '`ng add` installs the package and executes its initialization schematic.'
  },
  {
    id: 21,
    text: 'What configuration section defines global styles and scripts injection?',
    options: [
      '"buildTools"',
      '"assets"',
      '"styles" and "scripts" arrays under the build target in angular.json',
      '"global"'
    ],
    correctIndex: 2,
    explanation: 'Build target config includes arrays "styles" and "scripts" for global bundling.'
  },
  {
    id: 22,
    text: 'Budgets in angular.json allow you to:',
    options: [
      'Automatically minify TypeScript',
      'Set size thresholds that warn or error if exceeded',
      'Enforce code style rules',
      'Manage CDN endpoints'
    ],
    correctIndex: 1,
    explanation: 'Budgets define maximum sizes; exceeding triggers warnings or errors.'
  },
  {
    id: 23,
    text: 'Which command enables CLI analytics collection?',
    options: ['ng analytics enable', 'ng enable analytics', 'ng analytics on', 'ng metrics enable'],
    correctIndex: 0,
    explanation: '`ng analytics enable` toggles the analytics opt-in.'
  },
  {
    id: 24,
    text: 'To disable analytics:',
    options: ['ng analytics off', 'ng analytics disable', 'ng disable analytics', 'ng metrics disable'],
    correctIndex: 1,
    explanation: '`ng analytics disable` turns off analytics.'
  },
  {
    id: 25,
    text: 'How do you clear the Angular CLI build cache?',
    options: ['ng cache remove', 'ng cache clear', 'ng cache clean', 'ng clean-cache'],
    correctIndex: 1,
    explanation: '`ng cache clear` purges the local build cache.'
  },
  {
    id: 26,
    text: 'Which command prints cache status and entries?',
    options: ['ng cache info', 'ng cache list', 'ng cache report', 'ng cache status'],
    correctIndex: 1,
    explanation: '`ng cache list` displays entries and status.'
  },
  {
    id: 27,
    text: 'How to generate a library within a workspace?',
    options: ['ng new library my-lib', 'ng generate library my-lib', 'ng add library my-lib', 'ng library my-lib'],
    correctIndex: 1,
    explanation: '`ng generate library <name>` scaffolds a publishable library project.'
  },
  {
    id: 28,
    text: 'Purpose of "fileReplacements" in a build configuration:',
    options: [
      'Add polyfills automatically',
      'Replace source files (e.g., environment.ts) per configuration',
      'Switch styling preprocessor',
      'Inline templates at build time'
    ],
    correctIndex: 1,
    explanation: 'File replacements map original files to substitutes in specific builds.'
  },
  {
    id: 29,
    text: 'Which flag builds and watches for changes continuously?',
    options: ['ng build --watch', 'ng serve --watch', 'ng build --continuous', 'ng build --live'],
    correctIndex: 0,
    explanation: '`--watch` rebuilds on file changes producing new output.'
  },
  {
    id: 30,
    text: 'Difference between ng build and ng serve:',
    options: [
      'ng serve writes to disk; ng build serves from memory',
      'ng serve uses in-memory build and dev server; ng build outputs files to /dist',
      'Both identical except port',
      'ng build only runs tests'
    ],
    correctIndex: 1,
    explanation: 'Serve -> memory + dev server; build -> persists assets to disk.'
  },
  {
    id: 31,
    text: 'Command to lint code (if ESLint schematic installed)?',
    options: ['ng lint', 'ng check-style', 'ng analyze', 'ng style'],
    correctIndex: 0,
    explanation: '`ng lint` invokes the lint builder (ESLint when configured).'
  },
  {
    id: 32,
    text: 'After migrating to ESLint, configuration typically resides in:',
    options: ['angular.json only', '.eslintrc.json (or .eslintrc.cjs)', 'tsconfig.json', 'package-lock.json'],
    correctIndex: 1,
    explanation: 'ESLint configs are stored in .eslintrc.* files.'
  },
  {
    id: 33,
    text: 'How to trigger production configuration including optimization & budgets?',
    options: [
      'ng build --prod (legacy)',
      'ng build --configuration production',
      'ng build --opt-production',
      'ng build --release-mode'
    ],
    correctIndex: 1,
    explanation: 'Use named configuration: production.'
  },
  {
    id: 34,
    text: 'Command to extract i18n messages for translation?',
    options: ['ng i18n-extract', 'ng extract-i18n', 'ng intl export', 'ng translate extract'],
    correctIndex: 1,
    explanation: '`ng extract-i18n` scans templates and outputs message catalog.'
  },
  {
    id: 35,
    text: 'To generate a standalone directive named Highlight:',
    options: [
      'ng generate directive highlight --standalone',
      'ng generate standalone-directive highlight',
      'ng directive highlight --no-module',
      'ng g highlight --directive-only'
    ],
    correctIndex: 0,
    explanation: 'Use directive schematic with --standalone.'
  },
  {
    id: 36,
    text: 'Where do you configure asset copying (favicon, images) for builds?',
    options: [
      'In tsconfig.app.json',
      'In the "assets" array under the build target in angular.json',
      'In package.json "assets" field',
      'In a .assetsrc file'
    ],
    correctIndex: 1,
    explanation: 'Assets are declared under the build target configuration.'
  },
  {
    id: 37,
    text: 'Which flag enables source maps in production for debugging?',
    options: [
      'ng build --configuration production --source-map',
      'ng build --prod --debug-map',
      'ng build --map-prod',
      'ng build --debug-sourcemap=true'
    ],
    correctIndex: 0,
    explanation: 'Use --source-map with the production configuration.'
  },
  {
    id: 38,
    text: 'How to add an Angular Material schematic and theme automatically?',
    options: [
      'ng add @angular/material',
      'ng install @angular/material --theme',
      'ng material add',
      'ng generate material'
    ],
    correctIndex: 0,
    explanation: '`ng add` executes the package’s schematic (e.g. theming prompts).'
  },
  {
    id: 39,
    text: 'Purpose of "defaultProject" in angular.json:',
    options: [
      'Sets first project deleted on clean',
      'Determines which project commands target when not specified',
      'Locks multi-project builds',
      'Forces build ordering'
    ],
    correctIndex: 1,
    explanation: 'If multiple projects exist, CLI defaults to the one specified.'
  },
  {
    id: 40,
    text: 'Which command shows help for all Angular CLI commands?',
    options: ['ng commands', 'ng man', 'ng help', 'ng list'],
    correctIndex: 2,
    explanation: '`ng help` lists commands and usage summaries.'
  },
  {
    id: 41,
    text: 'How do you run end-to-end tests (assuming a configured e2e builder)?',
    options: ['ng test --e2e', 'ng e2e', 'ng run e2e:start', 'ng serve --e2e'],
    correctIndex: 1,
    explanation: '`ng e2e` invokes the e2e builder for the default or specified project.'
  },
  {
    id: 42,
    text: 'Which flag can skip generating spec files when creating components?',
    options: ['--skip-spec', '--skip-tests', '--no-spec', '--omit-spec'],
    correctIndex: 1,
    explanation: '`--skip-tests` applies to component generation to omit spec files.'
  },
  {
    id: 43,
    text: 'How to see pending dependency updates including Angular core?',
    options: ['ng update', 'ng upgrade --list', 'ng dependencies --updates', 'ng npm audit'],
    correctIndex: 0,
    explanation: '`ng update` lists available package updates for Angular and others.'
  },
  {
    id: 44,
    text: 'Correct usage to update Angular core only (dry run first):',
    options: [
      'ng update @angular/core @angular/cli --dry-run',
      'ng update angular --dry-run',
      'ng update --core --dry-run',
      'ng upgrade core cli --simulate'
    ],
    correctIndex: 0,
    explanation: 'Specify packages explicitly. --dry-run avoids changes until confirmed.'
  },
  {
    id: 45,
    text: 'Which section defines CSS preprocessor setting post creation?',
    options: [
      'stylePreprocessor in tsconfig',
      'styles.format in angular.json',
      '"schematics": {"@schematics/angular:component": {"style": "scss"}} in angular.json',
      '.styleconfig.json'
    ],
    correctIndex: 2,
    explanation: 'Configure default style extension in the schematics section.'
  },
  {
    id: 46,
    text: 'How to generate a module with routing (legacy non-standalone scenario)?',
    options: [
      'ng generate module admin --routing',
      'ng new module admin --router',
      'ng module admin --routing-enabled',
      'ng generate routing-module admin'
    ],
    correctIndex: 0,
    explanation: 'Use module schematic with --routing for a routing module stub.'
  },
  {
    id: 47,
    text: 'A custom builder is configured under which field in angular.json?',
    options: [
      '"builders": { ... }',
      'Under "architect" (or "targets") inside a project configuration',
      'Under "executors" globally',
      'In package.json "builders"'
    ],
    correctIndex: 1,
    explanation: 'Project targets (architect) define builders/executors for build, test, etc.'
  },
  {
    id: 48,
    text: 'Which command enables/opts-in analytics interactively?',
    options: ['ng analytics prompt', 'ng analytics enable', 'ng enable analytics --interactive', 'ng analytics set true'],
    correctIndex: 1,
    explanation: 'Enable with `ng analytics enable` (may prompt when first running).'
  },
  {
    id: 49,
    text: 'Purpose of ng cache clear:',
    options: [
      'Compiles TypeScript caches to disk',
      'Clears the internal build cache to reclaim space / ensure fresh builds',
      'Removes node_modules',
      'Wipes environment variables'
    ],
    correctIndex: 1,
    explanation: 'Purges cached artifacts for clean subsequent builds.'
  },
  {
    id: 50,
    text: 'Command to display current configuration values (e.g., reading settings):',
    options: ['ng show-config', 'ng config list', 'ng config get', 'ng display config'],
    correctIndex: 2,
    explanation: '`ng config get` retrieves values; `ng config set` modifies them.'
  }
];

// (Optional) signal holding the questions for reactive use elsewhere
export const cliQuestionsSignal = signal(CLI_QUESTIONS);