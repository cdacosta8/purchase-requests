import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor, NgIf, DatePipe, SlicePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { Task } from '../../models/task-models';

@Component({
  selector: 'app-task-table',
  standalone: true,
  imports: [NgFor, NgIf, DatePipe, MatIconModule, MatChipsModule, MatButtonModule, SlicePipe],
  templateUrl: './task-table.component.html',
  styleUrls: ['./task-table.component.scss']
})
export class TaskTableComponent {
  @Input() tasks: Task[] = [];
  @Output() edit = new EventEmitter<string>();
}
