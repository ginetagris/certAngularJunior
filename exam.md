# Angular Exam Mock — 50 Multiple-Choice Questions (Angular 21.0, 4 opciones, varios con código)

Selecciona UNA respuesta correcta por pregunta.

1) Standalone bootstrap:
```ts
import { bootstrapApplication } from '@angular/platform-browser';
bootstrapApplication(AppComponent);
```
Implica:
A) Requiere AppModule  
B) No necesita NgModule (bootstrap standalone)  
C) Necesita RouterModule.forRoot en AppModule  
D) Solo válido en tests  

2) Nuevo control flow:
```html
@if (items.length > 0) { <p>{{ items.length }}</p> } @else { <p>empty</p> }
```
Con `items=[1,2,3]` renderiza:
A) nada B) 3 C) empty D) [1,2,3]

3) Bucle @for:
```html
@for (item of [2,4,6]; track item; let i = $index) {
  <span>{{ item + i }}</span>
}
```
Texto resultante:
A) 2 4 6 B) 2 5 8 C) 3 6 9 D) 2 4 6 8

4) Required input:
```ts
@Input({required:true}) id!: string;
```
Usar `<x></x>` sin `[id]` produce:
A) Error de compilación  
B) Error en runtime dev/AOT  
C) Valor vacío silencioso  
D) Funciona por el `!`  

5) Signals:
```ts
const count = signal(0);
count.set(2);
console.log(count());
```
Salida:
A) 0 B) 1 C) 2 D) undefined

6) Computed:
```ts
const count = signal(2);
const doubled = computed(() => count() * 2);
count.set(3);
console.log(doubled());
```
Salida:
A) 4 B) 6 C) 2 D) undefined

7) Effect:
```ts
const a = signal(1);
effect(() => console.log(a()));
a.set(2);
```
Log:
A) 1 B) 2 C) 1 luego 2 D) nada

8) HttpClient provisioning:
```ts
bootstrapApplication(App, { providers: [provideHttpClient()] });
```
Hace:
A) Registra HttpClient global  
B) Solo en componentes inyectables  
C) Requiere HttpClientModule  
D) No soportado  

9) Router provisioning:
```ts
bootstrapApplication(App, { providers: [provideRouter(routes)] });
```
Navegar a ruta definida:
A) Falla (falta forRoot)  
B) Funciona standalone  
C) Solo en dev  
D) Requiere NgModule  

10) `@defer` simple:
```html
@defer { <heavy /> }
```
Comportamiento por defecto:
A) Render inmediato  
B) Render diferido por heurísticas (idle/viewport)  
C) Error sin trigger  
D) Solo en SSR  

11) `@switch`:
```html
@switch (status) { @case('ok'){<p>A</p>} @default{<p>B</p>} }
```
Con `status='error'`:
A) A B) B C) nada D) error

12) Uso de @if/@for:
Para utilizarlos:
A) Importar CommonModule obligatorio  
B) Importar NgIf/NgFor manual  
C) Nada extra (control flow integrado)  
D) BrowserModule obligatorio  

13) `toSignal`:
```ts
const data$ = of(5).pipe(delay(50));
const s = toSignal(data$, { initialValue:0 });
setTimeout(()=> console.log(s()), 100);
```
Log:
A) 0 B) 5 C) undefined D) Error

14) `signal.update`:
```ts
const arr = signal<number[]>([]);
arr.update(a => [...a,1]);
console.log(arr().length);
```
Salida:
A) 0 B) 1 C) 2 D) Error

15) HttpClient tipado:
```ts
http.get<User[]>('/api/users').subscribe(v => console.log(Array.isArray(v)));
```
Log:
A) true B) false C) undefined D) throw

16) `@defer (on idle)`:
A) Difere hasta idle  
B) Render inmediato  
C) Necesita código TS para disparar  
D) Solo SSR  

17) Transform en @Input:
```ts
@Input({ transform: v => v.trim() }) query='';
```
`[query]="'  abc  '"` => query:
A) "  abc  " B) "abc" C) error D) null

18) Track en @for:
```html
@for (u of users; track u.id) { ... }
```
Reordenar:
A) Recrea todo DOM  
B) Conserva nodos por id  
C) Lanza error  
D) Sin efecto  

19) RouterLink con signal:
```html
<a [routerLink]="['/users', userId()]">Go</a>
```
`userId=signal(7)` href:
A) /users/7 B) /users/userId C) error D) undefined

20) FormControl nonNullable:
```ts
new FormControl('', { nonNullable:true, validators:[Validators.required] });
```
Valor inicial:
A) null B) '' C) undefined D) error

21) Estado de control flow legacy:
A) Eliminados *ngIf/*ngFor  
B) @if/@for recomendados; *ngIf/*ngFor siguen válidos  
C) Solo legacy disponibles  
D) @if/@for requieren NgModule  

22) Required input sin proveer:
A) Error de type-check/AOT  
B) Solo warning  
C) Silencioso  
D) Se autocompleta  

23) Signal en template:
```html
<button (click)="count.update(c=>c+1)">{{count()}}</button>
```
Click:
A) No refresca  
B) Refresca automáticamente  
C) Requiere detectChanges()  
D) Falla  

24) Lazy routes con provideRouter:
```ts
{ path:'admin', loadChildren:()=>import('./admin.routes').then(m=>m.ADMIN_ROUTES) }
```
A) Carga ansiosa  
B) Lazy code-splitting  
C) Requiere NgModule  
D) No soportado  

25) `inject()`:
A) Solo constructor  
B) Contexto de inyección (component/effect/initializer)  
C) Privado  
D) Eliminado  

26) switchMap cancelación:
```ts
q$.next(3); setTimeout(()=>q$.next(2),60);
```
Salida:
A) 0,1,2  
B) 0,1,2,0,1  
C) 0,0,1,1  
D) nada  

27) Auto cleanup de efectos/signals en componentes:
A) takeUntilDestroyed()  
B) Solo manual ngOnDestroy  
C) finalize()  
D) cleanup()  

28) Interceptor funcional:
```ts
withInterceptors([ (req,next)=>next(req.clone({setHeaders:{X:'1'}})) ])
```
Añade:
A) Nada B) Header X:1 C) Solo en respuesta D) Error  

29) Functional guard:
```ts
export const canActivateAdmin: CanActivateFn = () => inject(Auth).isAdmin();
```
Se registra:
A) providers del componente  
B) canActivate: [canActivateAdmin] en la ruta  
C) Solo NgModule  
D) No soportado  

30) `@defer (on viewport)`:
A) Render al entrar en viewport  
B) Siempre inmediato  
C) SSR únicamente  
D) Necesita trigger manual  

31) Required input + fullTemplateTypeCheck:
A) Error compilación  
B) Solo runtime  
C) Warning  
D) No efecto  

32) Mutación interna de objeto signal:
```ts
user().name='B';
```
Reactividad:
A) Actualiza vista  
B) No dispara; requiere set con copia  
C) Lanza excepción  
D) Devuelve undefined  

33) Cortocircuito @if:
`flag=false && total>0`
A) Renderiza ok  
B) No renderiza  
C) Error  
D) Muestra false  

34) `provideForms()`:
A) No soportado  
B) Provee APIs template y reactive  
C) Solo reactive  
D) Solo template  

35) routerLink + queryParams:
Href:
A) /search?q=ng B) /search/ng C) /search#q=ng D) /search  

36) toObservable(signal):
Primera emisión tras subscribe (ya se hizo `s.set(2)` antes):
A) 1 B) 2 C) ninguna D) error  

37) Orden interceptores:
`withInterceptors([A,B])`
A) B luego A B) A luego B C) Aleatorio D) Solo B  

38) RouterOutlet standalone en imports:
A) Inválido  
B) Válido  
C) Solo tests  
D) Deprecado  

39) @for track item.key reordenado:
A) Rebuild completo  
B) Conserva nodos  
C) Error  
D) Sin tracking  

40) `loadComponent`:
A) Permite lazy standalone component  
B) `component` hace lazy automáticamente  
C) Ambos deprecados  
D) Solo NgModule soportado  

41) typeof respuesta JSON objeto:
A) 'string' B) 'object' C) 'undefined' D) throw  

42) @defer (on timer(100)):
A) Inmediato B) ~100ms C) Solo scroll D) Nunca  

43) inject fuera de contexto:
A) Funciona B) Lanza error C) null D) Solo SSR  

44) withInMemoryScrolling:
A) Restaura scroll B) Rompe hydration C) Solo con NgModule D) Sin efecto  

45) Hydration Angular 21:
A) Eliminado B) Estable con router/control flow C) Solo legacy D) Requiere NgModule  

46) @placeholder:
A) Muestra mientras carga diferido  
B) Nunca aparece  
C) Diferido inmediato  
D) Error  

47) Limpieza effect en componente:
A) DestroyRef + takeUntilDestroyed()  
B) Imposible  
C) zone.runOutsideAngular  
D) setTimeout  

48) RouterOutlet standalone válido:
A) No B) Sí C) Solo SSR D) Deprecado  

49) Índices en @for (3 items) primera línea:
A) 0-false-false B) 1-true-false C) 0-true-false D) 0-false-true  

50) Test componente standalone:
A) En declarations  
B) En imports: [Componente]  
C) Necesita NgModule wrapper  
D) Solo shallow tests  
