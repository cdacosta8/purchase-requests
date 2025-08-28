import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { HttpClient } from '@angular/common/http';
import * as A from './tasks.actions';
import { catchError, map, of, switchMap, withLatestFrom, tap, delay } from 'rxjs';
import { TASKS_FEATURE } from './tasks.reducer';

const LS_TASKS = 'app_tasks_v1';
const LS_USERS = 'app_users_v1';
const LS_UI = 'app_ui_v1';

export class TasksEffects {
  private actions$ = inject(Actions);
  private http = inject(HttpClient);
  private store = inject(Store);

  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(A.init),
      delay(2000), // Delay to show the Skeleton
      switchMap(() => {
        try {
          const tasks = JSON.parse(localStorage.getItem(LS_TASKS) ?? 'null');
          const users = JSON.parse(localStorage.getItem(LS_USERS) ?? 'null');
          const ui = JSON.parse(localStorage.getItem(LS_UI) ?? 'null');

          const queue = [];
          if (Array.isArray(tasks) && Array.isArray(users)) {
            queue.push(A.loadSuccess({ tasks, users }));
          }
          if (ui) {
            queue.push(
              A.setSearch({ search: ui.search ?? '' }),
              A.setStatuses({ statuses: ui.statuses ?? null }),
              A.setSort({ by: ui.sortBy ?? 'updatedAt', dir: ui.sortDir ?? 'desc' }),
              A.setPage({ pageIndex: ui.pageIndex ?? 0, pageSize: ui.pageSize ?? 10 })
            );
          }
          if (queue.length) return of(...queue);
        } catch { }

        return this.http.get<{ tasks: any[]; users: any[] }>('assets/tasks.mock.json').pipe(
         
          map(data => A.loadSuccess({ tasks: data.tasks ?? [], users: data.users ?? [] })),
          catchError(error => of(A.loadFailure({ error })))
        );
      })
    )
  );

  persistEntities$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(A.upsertTask, A.removeTask, A.loadSuccess),
        withLatestFrom(
          this.store.select(TASKS_FEATURE.selectAllTasks),
          this.store.select(TASKS_FEATURE.selectAllUsers)
        ),
        tap(([_, tasks, users]) => {
          localStorage.setItem(LS_TASKS, JSON.stringify(tasks));
          localStorage.setItem(LS_USERS, JSON.stringify(users));
        })
      ),
    { dispatch: false }
  );

  persistUi$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(A.setSearch, A.setStatuses, A.setSort, A.setPage, A.resetUi),
        withLatestFrom(this.store.select(TASKS_FEATURE.selectUi)),
        tap(([_, ui]) => localStorage.setItem(LS_UI, JSON.stringify(ui)))
      ),
    { dispatch: false }
  );
}