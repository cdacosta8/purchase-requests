import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TaskStatus } from '../../models/task-models';
import { NgFor } from '@angular/common';
import { ALL_STATUS } from '../../const/task-consts';

@Component({
  selector: 'app-task-filter-bar',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, NgFor],
  templateUrl: './task-filter-bar.component.html',
  styleUrls: ['./task-filter-bar.component.scss']
})
export class TaskFilterBarComponent {
  @Output() searchChange = new EventEmitter<string>();
  @Output() statusChange = new EventEmitter<TaskStatus[] | null>();
  @Output() sortChange = new EventEmitter<{by: any, dir: 'asc'|'desc'}>();

  ALL = ALL_STATUS;
  search = '';
  statuses: TaskStatus[] | null = null;
  sortBy: any = 'updatedAt';
  sortDir: 'asc'|'desc' = 'desc';

  emitSort() {
    this.sortChange.emit({ by: this.sortBy, dir: this.sortDir });
  }
}
