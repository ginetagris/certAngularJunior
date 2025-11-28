// Banco completo de 50 preguntas MCQ Angular 21 (standalone, control flow @if/@for/@defer/@switch,
// signals, provideRouter, provideHttpClient, interceptores/guards funcionales, required inputs, lazy loading).
// Cada pregunta incluye: id, texto, opciones, índice correcto (0-based), explicación y opcionalmente snippet de código.
// NOTA: Se han corregido ambigüedades en:
//  - Pregunta 4 (required input) -> error de compilación (strict template checking).
//  - Pregunta 26 (switchMap cancelación) -> secuencia real: 0,0,1 (no se completa la primera serie de 3).
//  - Pregunta 36 (toObservable) -> primera emisión refleja valor actual tras set previo (2).
//
// Para integrar, importa QUESTIONS en tu componente QuizComponent.
// Ajusta estilos/explicaciones según tus necesidades.

export interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number; // 0-based
  explanation: string;
  code?: string;
}

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: 'Standalone bootstrap con bootstrapApplication(AppComponent) implica:',
    options: [
      'Requiere AppModule',
      'No necesita NgModule (bootstrap standalone)',
      'Debe usar RouterModule.forRoot en AppModule',
      'Solo válido en tests'
    ],
    correctIndex: 1,
    explanation: 'bootstrapApplication arranca la aplicación usando un componente standalone; no se requiere AppModule.'
  },
  {
    id: 2,
    text: '@if (items.length > 0) muestra conteo o "empty" según longitud; con items=[1,2,3] renderiza:',
    options: ['Nada', '3', 'empty', '[1,2,3]'],
    correctIndex: 1,
    explanation: 'La condición es verdadera y se renderiza el bloque principal mostrando 3.'
  },
  {
    id: 3,
    text: '@for (item of [2,4,6]; track item; let i = $index) { {{item + i}} } ¿Resultado?',
    options: ['2 4 6', '2 5 8', '3 6 9', '2 4 6 8'],
    correctIndex: 1,
    explanation: 'Se evalúa item+i: (2+0)=2, (4+1)=5, (6+2)=8.'
  },
  {
    id: 4,
    text: '@Input({required:true}) id!: string; Usar <x></x> sin id produce:',
    options: [
      'Error de compilación (type-check estricto)',
      'Error runtime dev/AOT',
      'Valor vacío silencioso',
      'Funciona por el operador !'
    ],
    correctIndex: 0,
    explanation: 'Con fullTemplateTypeCheck/strict el input requerido ausente genera error de compilación.'
  },
  {
    id: 5,
    text: 'Signals: tras count.set(2), count() devuelve:',
    options: ['0', '1', '2', 'undefined'],
    correctIndex: 2,
    explanation: 'La signal almacena 2 y se lee invocándola como función.'
  },
  {
    id: 6,
    text: 'computed(() => count()*2) tras count.set(3) devuelve:',
    options: ['4', '6', '2', 'undefined'],
    correctIndex: 1,
    explanation: 'Computed recalcula en cada cambio reactivo: 3*2=6.'
  },
  {
    id: 7,
    text: 'effect(() => console.log(a())) con a=1 luego a.set(2) loguea:',
    options: ['1', '2', '1 luego 2', 'Nada'],
    correctIndex: 2,
    explanation: 'Effect corre inmediatamente y tras cambiar la dependencia (1 y luego 2).'
  },
  {
    id: 8,
    text: 'provideHttpClient() en bootstrapApplication:',
    options: [
      'Registra HttpClient globalmente',
      'Solo disponible si se marca @Injectable en componentes',
      'Requiere HttpClientModule adicional',
      'No está soportado en modo standalone'
    ],
    correctIndex: 0,
    explanation: 'Se usa provisioning funcional; no requiere HttpClientModule.'
  },
  {
    id: 9,
    text: 'provideRouter(routes) permite navegación:',
    options: [
      'Falla: falta RouterModule.forRoot',
      'Funciona en modo standalone',
      'Solo en modo dev',
      'Necesita un NgModule intermedio'
    ],
    correctIndex: 1,
    explanation: 'El router se configura vía providers sin NgModule.'
  },
  {
    id: 10,
    text: 'Bloque @defer { <heavy /> } sin triggers explícitos:',
    options: [
      'Render inmediato',
      'Render diferido usando heurísticas (idle/viewport)',
      'Error por falta de trigger',
      'Solo se ejecuta en SSR'
    ],
    correctIndex: 1,
    explanation: 'Por defecto se difiere usando heurísticas (idle, viewport).'
  },
  {
    id: 11,
    text: '@switch (status) con case("ok") y default; si status="error":',
    options: ['Renderiza A', 'Renderiza B', 'No renderiza nada', 'Lanza error'],
    correctIndex: 1,
    explanation: 'No coincide con case("ok") y cae en @default.'
  },
  {
    id: 12,
    text: 'Uso de @if/@for en Angular 21 requiere importar:',
    options: ['CommonModule siempre', 'NgIf y NgFor manualmente', 'Nada adicional (control flow integrado)', 'BrowserModule exclusivo'],
    correctIndex: 2,
    explanation: 'El nuevo control flow es parte del core y no requiere import explícito.'
  },
  {
    id: 13,
    text: 'toSignal(observable, { initialValue }) tras emisión reemplaza el valor; con emisión 5 al retraso y lectura posterior:',
    options: ['Mantiene 0', 'Muestra 5', 'undefined', 'Lanza error: deprecado'],
    correctIndex: 1,
    explanation: 'Tras emitir el observable, la signal refleja el último valor (5).'
  },
  {
    id: 14,
    text: 'arr.update(a => [...a,1]) sobre signal<number[]> inicialmente []:',
    options: ['Longitud 0', 'Longitud 1', 'Longitud 2', 'Error update no existe'],
    correctIndex: 1,
    explanation: 'Se crea nuevo array con un elemento.'
  },
  {
    id: 15,
    text: 'http.get<User[]>("/api/users") con respuesta JSON array:',
    options: ['Array.isArray(v) => true', 'Devuelve objeto no iterable', 'undefined', 'throw'],
    correctIndex: 0,
    explanation: 'Tipado <User[]> castea a array de usuarios; es un array.'
  },
  {
    id: 16,
    text: '@defer (on idle) significa:',
    options: [
      'Diferir hasta que el navegador esté idle',
      'Render inmediato',
      'Necesita activación manual desde TS',
      'Solo aplica en SSR'
    ],
    correctIndex: 0,
    explanation: 'Idle trigger espera que el navegador esté en estado inactivo.'
  },
  {
    id: 17,
    text: '@Input con transform: v.trim() sobre valor "  abc  " produce:',
    options: ['"  abc  "', '"abc"', 'Error transform', 'null'],
    correctIndex: 1,
    explanation: 'Transform aplica trim antes de asignar al input.'
  },
  {
    id: 18,
    text: '@for (u of users; track u.id) reordenando lista:',
    options: [
      'Recrea todos los nodos',
      'Conserva nodos por clave id',
      'Lanza error de tracking',
      'No tiene efecto alguno'
    ],
    correctIndex: 1,
    explanation: 'Tracking por id permite reutilizar nodos evitando reconstrucción total.'
  },
  {
    id: 19,
    text: 'RouterLink con signal userId()=7: ["/users", userId()] genera href:',
    options: ['/users/7', '/users/userId', 'Error en runtime', 'undefined'],
    correctIndex: 0,
    explanation: 'Se resuelve la ruta concatenando valor dinámico.'
  },
  {
    id: 20,
    text: 'FormControl("", { nonNullable:true }) valor inicial:',
    options: ['null', '"" (cadena vacía)', 'undefined', 'Error por nonNullable'],
    correctIndex: 1,
    explanation: 'nonNullable evita valores nulos; se conserva la cadena vacía.'
  },
  {
    id: 21,
    text: 'Estado de *ngIf/*ngFor en Angular 21 junto a @if/@for:',
    options: [
      'Eliminados del framework',
      'Se recomienda @if/@for pero *ngIf/*ngFor siguen soportados',
      'Solo existen los legacy',
      'Nuevo control flow requiere NgModule'
    ],
    correctIndex: 1,
    explanation: 'Ambos coexisten; nuevos bloques recomendados.'
  },
  {
    id: 22,
    text: 'Input marcado required sin proveerse con strict template checking produce:',
    options: [
      'Error de type-check/AOT',
      'Solo warning en consola',
      'Silencio total',
      'Autocompletado con valor por defecto'
    ],
    correctIndex: 0,
    explanation: 'El compilador detecta input requerido faltante.'
  },
  {
    id: 23,
    text: 'Actualizar signal en plantilla con count.update(c=>c+1) y mostrar count():',
    options: [
      'No refresca la vista',
      'Refresca automáticamente la vista',
      'Requiere detectChanges() manual',
      'Falla en producción'
    ],
    correctIndex: 1,
    explanation: 'Signals re-renderizan automáticamente el template consumiendo la signal.'
  },
  {
    id: 24,
    text: 'Lazy route con loadChildren => import("./admin.routes")...:',
    options: [
      'Carga ansiosa el módulo',
      'Realiza code-splitting lazy',
      'Requiere NgModule adicional',
      'No soportado en Angular 21'
    ],
    correctIndex: 1,
    explanation: 'La función dinámica crea chunk separado y carga on-demand.'
  },
  {
    id: 25,
    text: 'Función inject() en Angular 21:',
    options: [
      'Solo usable en constructores',
      'Usable en contextos de inyección (component/effect/guard/interceptor)',
      'API privada',
      'Eliminada'
    ],
    correctIndex: 1,
    explanation: 'Disponible en cualquier contexto con un injector activo.'
  },
  {
    id: 26,
    text: 'switchMap cancelación: interval(50).take(n), emitir 3 luego emitir 2 a los 60ms (segunda emisión cancela primera): secuencia:',
    options: [
      '0,1,2',
      '0,1,2,0,1',
      '0,0,1',
      'Nada'
    ],
    correctIndex: 2,
    explanation: 'La segunda emisión llega tras primer valor (0). Cancela el stream de 3 antes de publicar 1 y 2. El nuevo stream emite 0 y 1.'
  },
  {
    id: 27,
    text: 'Auto-clean de suscripciones/efectos en componentes con signals:',
    options: [
      'takeUntilDestroyed() / DestroyRef',
      'Solo manual en ngOnDestroy',
      'finalize() en todos los observables',
      'cleanup() global'
    ],
    correctIndex: 0,
    explanation: 'takeUntilDestroyed/DestoyRef facilitan limpieza automática.'
  },
  {
    id: 28,
    text: 'Interceptor funcional con clone y header X:1:',
    options: [
      'No añade header',
      'Añade header X:1 a cada request',
      'Solo modifica respuestas',
      'Rompe la cadena y lanza error'
    ],
    correctIndex: 1,
    explanation: 'Se clona la request con setHeaders y se pasa al siguiente handler.'
  },
  {
    id: 29,
    text: 'Guard funcional CanActivateFn se registra:',
    options: [
      'En providers del componente',
      'En la ruta: canActivate: [guardFn]',
      'Solo en NgModule.providers',
      'No soportado'
    ],
    correctIndex: 1,
    explanation: 'Se referencia directamente en la definición de rutas.'
  },
  {
    id: 30,
    text: '@defer (on viewport) carga bloque:',
    options: [
      'Al entrar en viewport',
      'Siempre inmediatamente',
      'Solo en SSR',
      'Requiere trigger manual TS'
    ],
    correctIndex: 0,
    explanation: 'Viewport trigger espera la intersección del bloque con la ventana visual.'
  },
  {
    id: 31,
    text: 'Missing required input + fullTemplateTypeCheck:',
    options: [
      'Error de compilación',
      'Solo error runtime',
      'Warning ignorado',
      'Sin efecto'
    ],
    correctIndex: 0,
    explanation: 'Se valida en tiempo de compilación en modo estricto.'
  },
  {
    id: 32,
    text: 'Mutación interna de objeto proveniente de signal (user().name="B") dispara re-render:',
    options: [
      'Sí, siempre refleja el cambio',
      'No, requiere user.set({...user(), name:"B"})',
      'Lanza excepción por mutación',
      'Devuelve undefined'
    ],
    correctIndex: 1,
    explanation: 'Las signals detectan cambios por referencia; mutación interna no avisa.'
  },
  {
    id: 33,
    text: '@if (flag && total > 0) con flag=false y total=10:',
    options: [
      'Renderiza <p>ok</p>',
      'No renderiza nada',
      'Lanza error',
      'Renderiza "false"'
    ],
    correctIndex: 1,
    explanation: 'flag=false hace short-circuit; expresión completa false -> no se muestra bloque.'
  },
  {
    id: 34,
    text: 'provideForms() en bootstrap:',
    options: [
      'No soportado',
      'Provee APIs template-driven y reactive',
      'Solo reactive forms',
      'Solo template-driven forms'
    ],
    correctIndex: 1,
    explanation: 'Hace disponibles ambas aproximaciones sin NgModule.'
  },
  {
    id: 35,
    text: 'routerLink + queryParams={q:"ng"} genera:',
    options: [
      '/search?q=ng',
      '/search/ng',
      '/search#q=ng',
      '/search'
    ],
    correctIndex: 0,
    explanation: 'Se adjuntan query params como parte de la URL (?q=ng).'
  },
  {
    id: 36,
    text: 'toObservable(signal) tras s.set(2) y luego subscribe:',
    options: [
      'Emite 1 primero',
      'Emite 2 primero',
      'No emite inicial',
      'Error al suscribirse'
    ],
    correctIndex: 1,
    explanation: 'Al suscribirse, emite el valor actual de la signal (2) ya actualizado.'
  },
  {
    id: 37,
    text: 'Orden de interceptores withInterceptors([A,B]) en requests:',
    options: [
      'B luego A',
      'A luego B',
      'Orden aleatorio',
      'Solo se ejecuta B'
    ],
    correctIndex: 1,
    explanation: 'Se aplican en el orden declarado A -> B en la cadena.'
  },
  {
    id: 38,
    text: 'Standalone imports: RouterOutlet y RouterLink en imports de componente:',
    options: [
      'Inválido sin RouterModule',
      'Válido; son standalone directives',
      'Solo válido en tests',
      'Deprecado en Angular 21'
    ],
    correctIndex: 1,
    explanation: 'RouterOutlet y RouterLink son standalone y se pueden importar directamente.'
  },
  {
    id: 39,
    text: '@for (item of items; track item.key) reordenando items con keys únicas:',
    options: [
      'Reconstruye todo el DOM',
      'Conserva nodos según key',
      'Error si no se usa función trackBy',
      'No hay tracking en @for'
    ],
    correctIndex: 1,
    explanation: 'Tracking por expresión clave evita reconstrucción completa.'
  },
  {
    id: 40,
    text: 'loadComponent en rutas Angular 21:',
    options: [
      'Permite lazy de componentes standalone',
      'component soporta lazy por defecto',
      'Ambos deprecados',
      'Solo NgModule soportado'
    ],
    correctIndex: 0,
    explanation: 'loadComponent proporciona carga diferida de componentes standalone.'
  },
  {
    id: 41,
    text: 'typeof v tras http.get("/api") recibiendo JSON objeto:',
    options: ['"string"', '"object"', '"undefined"', 'throw'],
    correctIndex: 1,
    explanation: 'El JSON parseado se entrega como objeto -> typeof "object".'
  },
  {
    id: 42,
    text: '@defer (on timer(100)) { <p>late</p> } renderiza:',
    options: [
      'Inmediatamente',
      'Tras ~100ms',
      'Solo al hacer scroll',
      'Nunca sin triggers'
    ],
    correctIndex: 1,
    explanation: 'El trigger timer pospone la inserción ~100ms.'
  },
  {
    id: 43,
    text: 'inject(Svc) al nivel top (fuera de contexto DI activo):',
    options: [
      'Funciona',
      'Lanza error: no hay contexto',
      'Retorna null',
      'Solo válido en SSR'
    ],
    correctIndex: 1,
    explanation: 'Se requiere contexto de inyección (constructor, factory, effect, guard, interceptor).'
  },
  {
    id: 44,
    text: 'withInMemoryScrolling({ scrollPositionRestoration:"enabled" }):',
    options: [
      'Restaura posición de scroll en navegación',
      'Rompe hydration',
      'Solo funciona con NgModule',
      'No tiene efecto'
    ],
    correctIndex: 0,
    explanation: 'Activa restauración de scroll en transiciones de ruta.'
  },
  {
    id: 45,
    text: 'Hydration Angular 21 con control flow y router:',
    options: [
      'Eliminado',
      'Hydration estable y soportado',
      'Solo para directivas legacy',
      'Requiere NgModule'
    ],
    correctIndex: 1,
    explanation: 'Hydration estable incluye soporte para control flow y router en modo standalone.'
  },
  {
    id: 46,
    text: '@defer con @placeholder muestra placeholder:',
    options: [
      'Mientras carga diferido',
      'Nunca lo muestra',
      'Render inmediato del diferido',
      'Error sintáctico'
    ],
    correctIndex: 0,
    explanation: 'El placeholder sustituye al contenido hasta que se monta el bloque diferido.'
  },
  {
    id: 47,
    text: 'Limpieza de efectos signals en componentes:',
    options: [
      'Usando DestroyRef + helpers como takeUntilDestroyed()',
      'No es posible',
      'Mediante zone.runOutsideAngular',
      'Con setTimeout en ngOnDestroy'
    ],
    correctIndex: 0,
    explanation: 'DestroyRef y APIs auxiliares facilitan cleanup automático.'
  },
  {
    id: 48,
    text: 'RouterOutlet standalone en imports del componente root:',
    options: [
      'Inválido',
      'Válido (RouterOutlet es standalone)',
      'Solo para SSR',
      'Deprecado'
    ],
    correctIndex: 1,
    explanation: 'Se importa directamente sin RouterModule.'
  },
  {
    id: 49,
    text: '@for con $index, $first, $last para 3 elementos, primera línea:',
    options: ['0-false-false', '1-true-false', '0-true-false', '0-false-true'],
    correctIndex: 2,
    explanation: '$index=0, $first=true, $last=false para el primer elemento.'
  },
  {
    id: 50,
    text: 'Test de componente standalone recomendado:',
    options: [
      'Declararlo en TestBed.declarations',
      'Importarlo en TestBed.imports: [Componente]',
      'Envolverlo siempre en un NgModule',
      'Solo se permiten shallow tests'
    ],
    correctIndex: 1,
    explanation: 'Se importa directamente en imports del TestBed (standalone).'
  }
];