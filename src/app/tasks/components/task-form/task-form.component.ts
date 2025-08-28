import { Component, Inject, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { Store } from '@ngrx/store';
import { Task, TaskPriority, TaskStatus } from '../../models/task-models';
import * as A from '../../state/tasks.actions';
import { MatNativeDateModule } from '@angular/material/core';
import { NgFor } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ALL_PRIORITY, ALL_STATUS } from '../../const/task-consts';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    NgFor,
    MatDialogModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent implements OnInit {
 private store = inject(Store);
  dialogRef = inject(MatDialogRef<TaskFormComponent>);
  constructor(@Inject(MAT_DIALOG_DATA) public data: Partial<Task> | null, private fb: FormBuilder) {}

 ALL_STATUS = ALL_STATUS;
  ALL_PRIORITY= ALL_PRIORITY;

  form = this.fb.group({
    uid: [crypto.randomUUID()],
    title: ['', [Validators.required, Validators.maxLength(200)]],
    status: [ALL_STATUS[0] as TaskStatus, Validators.required],
    priority: [ALL_PRIORITY[0] as TaskPriority],
    dueDate: [null as Date | null],
    description: [''],
    tags: [[] as string[]],
    requesterName: [''],
    updatedAt: [new Date().toISOString()]
  });

  ngOnInit() {
    if (this.data) {
      // Normalizamos valores recibidos
      const normalized = {
        uid: this.data.uid ?? crypto.randomUUID(),
        title: this.data.title ?? '',
        status: (this.data.status && this.ALL_STATUS.includes(this.data.status)) ? this.data.status : ALL_STATUS[0],
        priority: (this.data.priority && this.ALL_PRIORITY.includes(this.data.priority as any))
          ? this.data.priority
          : ALL_PRIORITY[0],
        dueDate: this.data.dueDate ? new Date(this.data.dueDate) : null,
        description: this.data.description ?? '',
        tags: this.data.tags ?? [],
        requesterName: this.data.requesterName ?? '',
        updatedAt: this.data.updatedAt ?? new Date().toISOString()
      } as any;

      this.form.patchValue(normalized, { emitEvent: false });
    }
  }

  save() {
    const v = this.form.value;
    const task: Task = {
      ...(v as any),
      dueDate: v.dueDate ? new Date(v.dueDate).toISOString() : undefined,
      updatedAt: new Date().toISOString()
    };
    this.store.dispatch(A.upsertTask({ task }));
    this.dialogRef.close(true);
  }
}
