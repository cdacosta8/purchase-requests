import { createSelector } from '@ngrx/store';
import { TASKS_FEATURE } from './tasks.reducer';
import { Task } from '../models/task-models';
import { compareValues } from '../util/sort.utils';

export const selectUi = TASKS_FEATURE.selectUi;
export const selectAllTasks = TASKS_FEATURE.selectAllTasks;

export const selectFiltered = createSelector(
  selectAllTasks,
  selectUi,
  (tasks, ui) => {
    const q = ui.search.toLowerCase().trim();
    const sts = ui.statuses;
    let arr = tasks;

    if (q) {
      arr = arr.filter(t =>
        t.title?.toLowerCase().includes(q) ||
        t.requesterName?.toLowerCase().includes(q) ||
        (t.description ?? '').toLowerCase().includes(q)
      );
    }
    if (sts?.length) arr = arr.filter(t => sts.includes(t.status));
    return arr;
  }
);

export const selectFilteredSorted = createSelector(
  selectFiltered,
  selectUi,
  (arr, ui) => {
    const mult = ui.sortDir === 'asc' ? 1 : -1;
    const by = ui.sortBy;
    return [...arr].sort((a: Task, b: Task) => mult * compareValues((a as any)[by], (b as any)[by]));
  }
);

export const selectTotalAfterFilter = createSelector(selectFilteredSorted, arr => arr.length);

export const selectPagedTasks = createSelector(
  selectFilteredSorted,
  selectUi,
  (arr, ui) => {
    const start = ui.pageIndex * ui.pageSize;
    return arr.slice(start, start + ui.pageSize);
  }
);

export const selectLoaded  = createSelector(TASKS_FEATURE.selectTasks, t => t.loaded);
export const selectError   = createSelector(TASKS_FEATURE.selectTasks, t => t.error ?? null);
export const selectLoading = createSelector(selectLoaded, loaded => !loaded);
  


export const selectPageIndex = createSelector(selectUi, ui => ui.pageIndex);
export const selectPageSize  = createSelector(selectUi, ui => ui.pageSize);
export const selectSortBy    = createSelector(selectUi, ui => ui.sortBy);
export const selectSortDir   = createSelector(selectUi, ui => ui.sortDir);
export const selectSearch    = createSelector(selectUi, ui => ui.search);
export const selectStatuses  = createSelector(selectUi, ui => ui.statuses);