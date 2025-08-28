import { createFeature, createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityState } from '@ngrx/entity';
import { Task, TaskStatus, User } from '../models/task-models';
import * as TasksActions from './tasks.actions';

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

const usersAdapter = createEntityAdapter<User>({ selectId: u => u.id });
const tasksAdapter = createEntityAdapter<Task>({ selectId: t => t.uid });

const initialUsers = usersAdapter.getInitialState();
const initialTasks: TasksEntitiesState = tasksAdapter.getInitialState({ loaded: false });

const initialUi: UiState = {
  search: '',
  statuses: null,
  sortBy: 'updatedAt',
  sortDir: 'desc',
  pageIndex: 0,
  pageSize: 10
};

export interface State {
  users: UsersState;
  tasks: TasksEntitiesState;
  ui: UiState;
}

const initialState: State = { users: initialUsers, tasks: initialTasks, ui: initialUi };

export const TASKS_FEATURE = createFeature({
  name: 'tasksFeature',
  reducer: createReducer(
    initialState,
    on(TasksActions.loadSuccess, (state, { tasks, users }) => ({
      ...state,
      users: usersAdapter.setAll(users, state.users),
      tasks: tasksAdapter.setAll(tasks, { ...state.tasks, loaded: true, error: undefined })
    })),
    on(TasksActions.loadFailure, (state, { error }) => ({
      ...state, tasks: { ...state.tasks, loaded: true, error }
    })),

    on(TasksActions.upsertTask, (state, { task }) => ({
      ...state,
      tasks: tasksAdapter.upsertOne({ ...task, updatedAt: new Date().toISOString() }, state.tasks)
    })),
    on(TasksActions.removeTask, (state, { uid }) => ({
      ...state, tasks: tasksAdapter.removeOne(uid, state.tasks)
    })),

    on(TasksActions.setSearch, (state, { search }) => ({
      ...state, ui: { ...state.ui, search, pageIndex: 0 }
    })),
    on(TasksActions.setStatuses, (state, { statuses }) => ({
      ...state, ui: { ...state.ui, statuses, pageIndex: 0 }
    })),
    on(TasksActions.setSort, (state, { by, dir }) => ({
      ...state, ui: { ...state.ui, sortBy: by, sortDir: dir, pageIndex: 0 }
    })),
    on(TasksActions.setPage, (state, { pageIndex, pageSize }) => ({
      ...state, ui: { ...state.ui, pageIndex, pageSize }
    })),
    on(TasksActions.resetUi, () => initialState)
  ),
  extraSelectors: ({ selectUsers, selectTasks, selectUi }) => {
    const us = usersAdapter.getSelectors(selectUsers);
    const ts = tasksAdapter.getSelectors(selectTasks);
    return {
      selectAllUsers: us.selectAll,
      selectUserEntities: us.selectEntities,
      selectAllTasks: ts.selectAll,
      selectTaskEntities: ts.selectEntities,
      selectUi
    };
  }
});