# ARCHITECTURE

> Angular 16 (standalone APIs + signals) · Angular Material (MDC) · NgRx 16 (Entity + selectors)  
> Dark/Light theme via CSS tokens · Skeleton loading (performance polish)  
> Tests: 1 Unit (Karma/Jasmine) + 1 E2E (Cypress)

---

## 1) Overview

The **Purchase Requests** app implements:

- **Shell layout** with a sidebar and a **Theme** switch (light/dark).
- Main route **`/tasks`** with list, **search**, **multi‑status filter**, **sorting**, and **pagination**.
- **Create/Edit** via an Angular Material **dialog** (reactive forms + datepicker).
- **State management** with **NgRx**: UI state (search, filters, sort, paging) and entities (tasks/users) live in the store.
- **Skeleton loading**: visual feedback while the mock data is being fetched.

Run locally:
```bash
npm ci
npm start   # http://localhost:4200
```

---

## 2) Folder structure (feature‑first) — current

```
src/
  app/
    layout/
      shell/
        shell.component.ts
        shell.component.html
        shell.component.scss

    shared/
      ui/
        skeleton/
          skeleton-table/
            skeleton-table.component.ts
            skeleton-table.component.html
            skeleton-table.component.scss

    tasks/
      components/
        task-filter-bar/
          task-filter-bar.component.ts
          task-filter-bar.component.html
          task-filter-bar.component.scss
        task-form/
          task-form.component.ts
          task-form.component.html
          task-form.component.scss
        task-table/
          task-table.component.ts
          task-table.component.html
          task-table.component.scss
      const/
        task-consts.ts
      container/
        tasks.component.ts
        tasks.component.html
        tasks.component.scss
        tasks.component.spec.ts
      models/
        task-models.ts
      state/
        tasks.actions.ts
        tasks.effects.ts
        tasks.reducer.ts
        tasks.selectors.ts
      util/
        sort.utils.ts
      tasks.routes.ts

    app.config.ts
    app.routes.ts

  assets/
    tasks.mock.json

  styles.scss
```

> **Imports:** Path aliases are **not used**. Use relative imports rooted at each feature:
> - From components to selectors: `../../state/tasks.selectors`
> - From feature files to models: `../models/task-models`
> - Shared UI skeleton component: `../../shared/ui/skeleton/skeleton-table/skeleton-table.component`

---

## 3) Data model — current

```ts
// src/app/tasks/models/task-models.ts

export type TaskStatus =
  | 'Backlog'
  | 'Pending'
  | 'In Progress'
  | 'In Review'
  | 'Done';

export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export interface User {
  id: string;
  name: string;
  email: string;
  active?: boolean;
  avatarUrl?: string;
}

export interface Task {
  uid: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
  tags?: string[];
  requesterName?: string;


  assignee?: {
    id: string;
    name: string;
    avatarUrl?: string;
    email?: string;
    active?: boolean;
  } | null;

  createdAt?: string;
  updatedAt?: string;
}
```

Notes:
- `uid` is the stable identifier for tasks (new items use `crypto.randomUUID()` in the form).

---

## 4) State management (NgRx 16)

### Feature state shape
```ts
export interface UsersState extends EntityState<User> {}
export interface TasksEntitiesState extends EntityState<Task> {
  loaded: boolean;
  error?: unknown;
}
export interface UiState {
  search: string;
  statuses: TaskStatus[] | null;
  sortBy: 'updatedAt'|'dueDate'|'title'|'priority'|'status';
  sortDir: 'asc'|'desc';
  pageIndex: number;
  pageSize: number;
}
export interface State {
  users: UsersState;
  tasks: TasksEntitiesState;
  ui: UiState;
}
```
- **Entity adapters**: `usersAdapter (id = u.id)` and `tasksAdapter (id = t.uid)`.
- `loaded` starts as `false` → drives the **skeleton** for the first load.

### Core actions
```
init, loadSuccess, loadFailure,
setSearch, setStatuses, setSort, setPage, resetUi,
upsertTask, removeTask
```

### Reducer highlights
- `initialTasks.loaded = false` so the first visit shows the skeleton.
- `loadSuccess` → `setAll(users/tasks)` + `loaded = true`.
- UI actions reset `pageIndex` to `0` when criteria change (search/status/sort).

### Selectors
- `selectFiltered` → applies `search` + `statuses`.
- `selectFilteredSorted` → sorts by `sortBy`/`sortDir`.
- `selectPagedTasks` → slices by `pageIndex`/`pageSize`.
- `selectLoaded`, `selectError`, `selectLoading = !loaded` (skeleton driver).

### Effects
- `init` → `http.get('assets/tasks.mock.json')` → `delay(300)` → `loadSuccess` / `loadFailure`.

---

## 5) UI ↔ Store flow

1. `TasksComponent` dispatches `init()` on `ngOnInit`.
2. The effect fetches the mock and emits `loadSuccess`.
3. Selectors compute `tasks` (filtered/sorted/paged), `total`, and `loading`.
4. `TaskFilterBarComponent` emits changes → container dispatches `setSearch`, `setStatuses`, `setSort`.
5. `MatPaginator` emits `(page)` → container dispatches `setPage`.
6. `TaskTableComponent` emits `(edit)` → container opens `TaskFormComponent` (dialog).
7. `TaskFormComponent.save()` → dispatches `upsertTask(task)`.

---

## 6) Components

- **ShellComponent**: layout + theme toggle using a `signal<'light'|'dark'>` and `document.documentElement.setAttribute('data-theme', ...)`.
- **TaskFilterBarComponent**: Material inputs; `[(ngModel)]` + `@Output` for search/status/sort.
- **TaskTableComponent**: displays current page and exposes an *Edit* action.
- **TaskFormComponent**: Material dialog; Reactive Forms; Datepicker (`MatNativeDateModule`); patches values when receiving `MAT_DIALOG_DATA`.
- **SkeletonTableComponent**: placeholder rows/cells shown while `selectLoading` is `true`.

---

## 7) Theming

- **CSS tokens** in `styles.scss`:
  - `:root` (default **dark**).
  - `[data-theme="light"]` overrides for light.
- **Material (MDC) overrides** for dark mode: `mat-select`, inputs, datepicker, dialog, paginator—ensuring proper contrast.
- Buttons/icons/labels honor `--color-text` and `--color-primary`.

---

## 8) Testing

**Unit (Karma/Jasmine)**  
- `TaskFilterBarComponent`: asserts `searchChange`, `statusChange` (multi), and `sortChange` emissions.

**E2E (Cypress)**  
- Flow: filter list → open edit → modify → save → assert updated fields.

```bash
npm run test
npm run e2e
npm run e2e:open
```

---

## 9) Build & Deploy

**Local**
```bash
npm ci
npm start
```

**GitHub Pages**
```bash
npm i -D angular-cli-ghpages
ng build --configuration production --base-href /purchase-requests/ --deploy-url /purchase-requests/
npx ngh --dir=dist/purchase-requests
# Settings → Pages → Source: gh-pages / (root)
# https://cdacosta8.github.io/purchase-requests/
```

Optional script:
```json
"deploy:gh": "ng build --configuration production --base-href /purchase-requests/ --deploy-url /purchase-requests/ && ngh --dir=dist/purchase-requests"
```

---

## 10) Decisions & trade‑offs

- **NgRx** over Signals-only/service: chosen for scalability, memoized selectors, and DevTools traceability.
- **Skeleton** over spinners: better perceived performance in lists.
- **CSS tokens** for theming: clean design/runtime separation and easy extension to more Material components.

---

## 11) Limitations

- No backend: edits live in memory (mock).  
- UI sub‑state persistence (filters/sort/page) not implemented (could be added with a meta‑reducer).  
- Minimal validation and baseline a11y.

---

## 12) Roadmap - how would scale or refactor given more time.

- Introduce **TypeScript path aliases** (e.g., `@features/*`, `@shared/*`, `@core/*`) to replace deep relative imports like `../../state/tasks.selectors` (update `tsconfig.json` and fix imports).
- Persist UI state (meta‑reducer) and/or router state for deep‑links.  
- CDK **virtual scrolling** for large datasets.  
- Consistent empty/error states with retry.  
- Real lazy routes for Users/Settings.  
- API layer + Effects for real CRUD.  
- i18n.  
- CI (GitHub Actions) for build + tests on each push.

