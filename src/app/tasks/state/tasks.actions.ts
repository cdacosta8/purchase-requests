import { createAction, props } from '@ngrx/store';
import { Task, TaskStatus, User } from '../models/task-models';

// Init / carga
export const init          = createAction('[Tasks] Init');
export const loadSuccess   = createAction('[Tasks] Load Success', props<{ tasks: Task[]; users: User[] }>());
export const loadFailure   = createAction('[Tasks] Load Failure', props<{ error: unknown }>());

// CRUD
export const upsertTask    = createAction('[Tasks] Upsert Task', props<{ task: Task }>());
export const removeTask    = createAction('[Tasks] Remove Task', props<{ uid: string }>());

// UI state
export const setSearch     = createAction('[Tasks] Set Search', props<{ search: string }>());
export const setStatuses   = createAction('[Tasks] Set Statuses', props<{ statuses: TaskStatus[] | null }>());
export const setSort       = createAction(
  '[Tasks] Set Sort',
  props<{ by: 'updatedAt'|'dueDate'|'title'|'priority'|'status'; dir: 'asc'|'desc' }>()
);
export const setPage       = createAction('[Tasks] Set Page', props<{ pageIndex: number; pageSize: number }>());
export const resetUi       = createAction('[Tasks] Reset Ui');