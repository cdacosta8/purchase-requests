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
  dueDate?: string;      // ISO
  tags?: string[];
  requesterName?: string;

  // El mock trae un objeto 'assignee'
  assignee?: {
    id: string;
    name: string;
    avatarUrl?: string;
    email?: string;
    active?: boolean;
  } | null;

  createdAt?: string;    // ISO
  updatedAt?: string;    // ISO
}