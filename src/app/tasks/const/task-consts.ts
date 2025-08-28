// src/app/shared/constants/task-options.ts

import { TaskPriority, TaskStatus } from "../models/task-models";


/** Catálogo de estados disponibles */
export const ALL_STATUS: ReadonlyArray<TaskStatus> = [
  'Backlog',
  'Pending',
  'In Progress',
  'In Review',
  'Done',
] as const;

/** Catálogo de prioridades disponibles */
export const ALL_PRIORITY: ReadonlyArray<TaskPriority> = [
  'Low',
  'Medium',
  'High',
  'Critical',
] as const;