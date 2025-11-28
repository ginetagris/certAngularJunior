# Angular 21 Junior Certification Prep

Este repositorio incluye un simulacro de examen de 50 preguntas tipo test (4 opciones) actualizado a Angular 21.0, incorporando:
- Standalone APIs (`bootstrapApplication`, componentes standalone)
- Nuevo control flow (`@if`, `@for`, `@switch`, `@defer`)
- Signals (`signal`, `computed`, `effect`, `toSignal`, `toObservable`)
- Required inputs y transforms en `@Input`
- `provideRouter`, lazy loading con `loadComponent` / `loadChildren` sin NgModules
- `provideHttpClient` con interceptores funcionales
- Interceptores y guards funcionales
- Form provisioning (`provideForms`)
- Hydration y SSR (contextual)

Archivos:
- `exam.md`: Las 50 preguntas.
- `answers.md`: Respuestas correctas.

Sugerencia de uso:
1. Responde el examen sin mirar el archivo de respuestas.
2. Revisa `answers.md`.
3. Marca las preguntas dudosas y repasa la documentación oficial Angular y RxJS.

Ideas futuras:
- Añadir un `quiz.json` para renderizar dinámicamente.
- Crear un componente Angular que calcule puntuación y muestre explicación.
- Añadir pruebas automatizadas para validar coherencia del banco de preguntas.

Licencia: Puedes adaptar libremente para preparación interna.