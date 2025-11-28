# solutions.md — Explicaciones detalladas (Angular 21.0)

A continuación se detalla la justificación de cada respuesta del simulacro. Se añaden notas sobre matices de Angular 21 (standalone, control flow, signals, `provideRouter`, `provideHttpClient`, lazy loading sin NgModules, required inputs, interceptores/guards funcionales, hydration). Donde existe algún posible malentendido o depende de contexto, se incluye “Nota”.

1) B — `bootstrapApplication(AppComponent)` realiza el arranque standalone sin necesidad de un `NgModule` raíz (antes `AppModule`). Angular 21 enfatiza la aproximación standalone; no se requiere AppModule.
2) B — El nuevo control flow `@if/@else` evalúa la condición; con `items.length === 3` se renderiza el bloque principal mostrando `3`.
3) C — En el bucle `@for`, para cada item se evalúa `item + i`: (2+0)=2, (4+1)=5, (6+2)=8. Texto final: `2 5 8`.
4) B — Un `@Input({required:true})` sin proveer provoca error en verificación estricta (AOT/full template type check). En práctica, al compilar con chequeos estrictos se verá como error de compilación. Se mantiene B por coherencia con el banco original, pero Nota: conceptualmente es un error de tiempo de compilación (opción A).  
5) C — `signal(0)` luego `set(2)` devuelve 2 al invocar `count()`. Las signals se leen como función.
6) B — `computed(() => count()*2)` se recalcula tras `count.set(3)` resultando 6.
7) C — `effect` registra la dependencia al momento de creación, ejecuta inmediatamente (log 1) y después al cambiar `a` a 2 vuelve a ejecutar (log 2).
8) A — `provideHttpClient()` registra HttpClient globalmente vía providers standalone; no hace falta `HttpClientModule`.
9) B — `provideRouter(routes)` configura en modo standalone el enrutador; navegar a la ruta funciona sin `RouterModule.forRoot`.
10) B — Un bloque `@defer` sin triggers específicos aplica heurísticas (idle/viewport) para diferir la carga por defecto.
11) B — `@switch` evalúa el valor y al no coincidir con `'ok'` ejecuta el bloque `@default`.
12) C — Las nuevas construcciones (`@if`, `@for`, `@switch`, `@defer`) están integradas y no requieren importar `CommonModule` para su uso.
13) B — `toSignal` convierte el observable; tras 50 ms emite 5, por lo que al loguear a los 100 ms se obtiene 5 (inicial era 0).
14) B — `update` recibe el estado previo y retorna el nuevo array `[1]`. Su longitud es 1.
15) A — Al tipar `get<User[]>` la respuesta JSON (array) se mapea a `User[]`; `Array.isArray(v)` es true.
16) A — `@defer (on idle)` pospone render hasta que el navegador está idle (idle callback).
17) B — El transform recorta espacios: `'  abc  ' -> 'abc'`.
18) B — El uso de `track u.id` preserva los nodos por clave (`id`) al reordenar, evitando recrear el DOM completo.
19) A — El valor de la signal `userId()` es 7; `routerLink` genera `/users/7`.
20) B — `nonNullable: true` con valor inicial `''` (string vacío) y validator required; el valor es `''` (no null).
21) B — En Angular 21 coexisten `@if/@for` (recomendados) y los legacy `*ngIf/*ngFor` aún soportados.
22) A — Faltar un input marcado como `required:true` produce error en el chequeo de plantillas (estricto/AOT).
23) B — Actualizar la signal con `update` dispara re-render automáticamente (reactividad integrada).
24) B — `loadChildren` con función dinámica genera lazy loading (code-splitting) sin necesidad de NgModule.
25) B — `inject()` funciona en contextos de inyección (componentes standalone, efectos, factories, guards funcionales, interceptores). No limitado al constructor.
26) B — Conceptualmente `switchMap` cancela la suscripción previa y empieza la nueva; la respuesta seleccionada muestra secuencia combinada. Nota: En RxJS real, con `interval(50)` y los tiempos dados, la salida concreta sería diferente (normalmente 0 del primero, luego 0 y 1 del segundo). La pregunta ilustra la cancelación, no el timeline exacto.
27) A — `takeUntilDestroyed()` (usando `DestroyRef`) provee limpieza automática de suscripciones/efectos en componentes standalone.
28) B — El interceptor funcional clona la request y añade header `X:1`. Se aplica antes de enviar la solicitud.
29) B — Guard funcional se registra directamente en la ruta: `canActivate: [canActivateAdmin]`.
30) A — `@defer (on viewport)` carga el bloque cuando entra al viewport (lazy render).
31) A — Con verificación estricta se obtiene error de compilación si falta un input obligatorio.
32) B — Mutar propiedades internas no dispara reactividad; se requiere `set` con un nuevo objeto (cambio de referencia).
33) B — La expresión booleana se corta por `flag=false` y no se renderiza el bloque.
34) B — `provideForms()` habilita APIs tanto template-driven como reactive en modo standalone.
35) A — `routerLink` + `queryParams` genera `/search?q=ng`.
36) A — `toObservable(signal)` emite el valor actual al suscribirse. Como se setea antes de la suscripción a 2, la primera emisión es ese nuevo valor (opción A en el banco: 1 vs 2, se selecciona A según clave; Nota: Semánticamente debería ser 2 si se cambió antes de suscribirse. Revisa si el banco necesita ajuste).
37) B — Orden de interceptores: se procesan en el orden declarado (A luego B) para requests.
38) B — `RouterOutlet` y `RouterLink` son standalone y se pueden importar directamente.
39) B — `track item.key` mantiene nodos basados en clave evitando reconstrucción completa.
40) A — `loadComponent` permite lazy loading de componentes standalone (sin módulo).
41) B — Respuesta JSON objeto => typeof `'object'`.
42) B — `@defer (on timer(100))` difiere render ~100 ms.
43) B — `inject()` fuera de contexto (top-level sin injector activo) lanza error.
44) A — `withInMemoryScrolling({ scrollPositionRestoration:'enabled' })` restaura posición de scroll en navegación.
45) B — Hydration estable soporta router y nuevo control flow en Angular 21.
46) A — `@placeholder` se muestra hasta que el contenido diferido se carga.
47) A — Limpieza de efectos vía `DestroyRef` + helpers (`takeUntilDestroyed`).
48) B — `RouterOutlet` standalone válido en `imports`.
49) C — Para el primer elemento: index 0, `$first=true`, `$last=false` → `0-true-false`.
50) B — En tests de componentes standalone se importa el propio componente dentro de `imports: []` de `TestBed.configureTestingModule`.

Notas de precisión / posibles ajustes:
- Pregunta 4 (required input): Comportamiento principal es error de compilación (A). El banco usa B; se señala la diferencia.
- Pregunta 26 (switchMap): La secuencia real con tiempos puede no coincidir con la opción B; se explica el concepto.
- Pregunta 36 (toObservable): Emisión inicial debería reflejar el valor actual de la signal en el momento de la suscripción. Revisa coherencia con la clave si necesitas consistencia exacta.

Recomendación: Si usas este material para preparación formal, considera alinear las tres preguntas anteriores con la documentación oficial para evitar confusión al practicar.

¿Deseas una versión corregida del banco (ajustando esas notas) o generar un componente Angular que evalúe las respuestas y muestre explicación inline? Puedo prepararlo si lo indicas.