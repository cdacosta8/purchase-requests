# Purchase Requests — Front-End Technical Test

> **Angular 16 (standalone + signals) · Angular Material (MDC) · NgRx 16**  
> **Dark/Light theme with CSS tokens** · **All list UX driven from the store**  
> **Performance polish:** Skeleton loading  
> **Tests:** 1 Unit (Karma/Jasmine) + 1 E2E (Cypress)

**Documentation:** [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## Packages & Versions (from `package.json`)

- **Angular**: `^16.1.0` (animations, common, compiler, core, forms, platform-browser, router)  
- **Angular Material**: `^16.2.14` (+ CDK `^16.2.14`)  
- **NgRx**: store/effects/entity/router-store/store-devtools `^16.3.0`  
- **RxJS**: `~7.8.0` · **Zone.js**: `~0.13.0` · **tslib**: `^2.3.0`  
- **Tooling**: CLI `~16.1.5` · build-angular `^16.1.5` · TypeScript `~5.1.3`  
- **Testing**: Karma `~6.4.0` · Jasmine `~4.6.0` · Cypress `^15.0.0`  
- **Utility**: start-server-and-test `^2.0.13`

> **Node**: 20+ recomendado.

---

## Scripts

```json
{
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test",
    "e2e": "start-server-and-test start http://localhost:4200 'cypress run'",
    "e2e:open": "start-server-and-test start http://localhost:4200 'cypress open'",
    "deploy:gh": "ng build --configuration production --base-href /purchase-requests/ --deploy-url /purchase-requests/ && ngh --dir=dist/purchase-requests"
  }
}
```

### Quick Commands

```bash
npm ci                    # installs exact dependencies
npm start                 # dev server → http://localhost:4200
npm run test              # unit tests (Karma/Jasmine)
npm run e2e               # E2E headless (Cypress)
npm run e2e:open          # E2E interactive (Cypress app)
npm run deploy:gh         # Deploy app GitHub Pages
```
---

## Live Demo

- **GitHub Pages**: https://cdacosta8.github.io/purchase-requests/

---

## Demo screenshots


| Home (Dark) | Home (Light) |
| --- | --- |
| ![dark](docs/01-home-dark.png) | ![light](docs/02-home-light.png) |

![Edit dialog](docs/03-edit-dialog.png)  
![Skeleton loading](docs/04-skeleton.png)

---

## Tech choices & rationale

### 1) State management — **NgRx 16** (chosen)
**Why NgRx?** The UI needs a single source of truth shared by the filter bar, table and modal (search, multi-status filter, sort, pagination, CRUD).  
NgRx gives predictable transitions via actions, **memoized selectors** for fast derived views, and **Effects** to centralize I/O. It’s easy to unit test and scales as features grow.

**Alternatives considered:** Signals or a service with BehaviorSubjects reduce boilerplate but become harder to test/trace when multiple components consume the same derived state. NgRx devtools + clear contracts outweighed initial setup.

---

## State management — Options & short rationale

This project **implements NgRx 16**. The test asked to consider *Angular signals, NGXS, NgRx, or a service pattern* and include a short rationale. Here is a concise comparison:

### ✅ **Chosen: NgRx 16**
- **When**: Multiple components share and derive the same data; need predictable flows (filters, sorting, pagination, CRUD), time-travel debugging, and clean testing seams.
- **Why**: Clear action → reducer → selector model; entity adapters; Effects centralize I/O; DevTools; great testability.
- **Trade‑offs**: More boilerplate than a simple service or a small signals store.

---

## Testing

### Unit tests (Karma/Jasmine)
- **TaskFilterBarComponent**:  
  - emits `searchChange` on typing  
  - emits `statusChange` (multi-select)  
  - emits `sortChange` (by + dir)

```bash
npm run test
```

### E2E (Cypress 15)
- **Spec**: `cypress/e2e/tasks-flow.cy.ts`  
- **Flow**: filter list → open edit → edit → save (assert updated title/status/priority)

```bash
npm run e2e       # headless
npm run e2e:open  # UI
```

**`cypress.config.ts`** example:
```ts
import { defineConfig } from 'cypress';
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4200',
    supportFile: false,
    viewportWidth: 1366,
    viewportHeight: 900,
    defaultCommandTimeout: 8000,
    retries: 1
  }
});
```


---

## Autor

Implemented with Angular 16 independent APIs and NgRx 16; token-first theming for scalability and maintainability.
