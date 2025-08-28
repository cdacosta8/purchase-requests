import { Component, inject, OnInit } from '@angular/core';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import * as Sel from '../state/tasks.selectors';
import * as A from '../state/tasks.actions';
import { TaskFormComponent } from '../components/task-form/task-form.component';
import { TaskFilterBarComponent } from '../components/task-filter-bar/task-filter-bar.component';
import { TaskTableComponent } from '../components/task-table/task-table.component';
import { Store } from '@ngrx/store';
import { TASKS_FEATURE } from '../state/tasks.reducer';
import { SkeletonTableComponent } from 'src/app/shared/ui/skeleton/skeleton-table/skeleton-table.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [MatPaginatorModule, MatButtonModule, MatDialogModule, TaskFilterBarComponent, TaskTableComponent, SkeletonTableComponent, NgIf],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss']
})
export class TasksComponent implements OnInit {
  private store = inject(Store);
  private dialog = inject(MatDialog);
  taskEntities = this.store.selectSignal(TASKS_FEATURE.selectTaskEntities);
  loading = this.store.selectSignal(Sel.selectLoading);

  tasks = this.store.selectSignal(Sel.selectPagedTasks);
  total = this.store.selectSignal(Sel.selectTotalAfterFilter);
  pageIdx = this.store.selectSignal(Sel.selectPageIndex);
  pageSize = this.store.selectSignal(Sel.selectPageSize);

  ngOnInit() {
    this.store.dispatch(A.init());
  }

  onSearchChange(v: string) {
    this.store.dispatch(A.setSearch({ search: v }));
  }
  
  onStatusChange(v: any) {
    this.store.dispatch(A.setStatuses({ statuses: v }));
  }

  onSortChange(e: { by: any, dir: 'asc' | 'desc' })
  {
    this.store.dispatch(A.setSort({ by: e.by, dir: e.dir }));
  }

  onPageChange(e: PageEvent) {
    this.store.dispatch(A.setPage({ pageIndex: e.pageIndex, pageSize: e.pageSize }));
  }

  createTask()
  {
    this.dialog.open(TaskFormComponent, { data: null, width: '640px' });
  }

  editTask(uid: string) {
    const task = this.taskEntities()[uid];
    if (!task) return;
    this.dialog.open(TaskFormComponent, { data: task, width: '640px' });
  }
}
