export type Role = 'admin' | 'technician';

export type TaskStatus = 'Non commencé' | 'En cours' | 'Terminé' | 'En attente de validation';

export interface User {
  username: string;
  password?: string; // Optional because we might sanitize it in UI
  role: Role;
}

export interface Task {
  id: string;
  technician: string;
  description: string;
  start: string; // Scheduled Start
  end: string;   // Scheduled Deadline
  completionDate?: string; // Actual Completion Date filled by Technician
  observation: string; // Instructions/Directives from Admin
  status: TaskStatus;
  createdAt: string;
  assignedBy?: string; // New field to track the assigner
}

export const STORAGE_KEYS = {
  TASKS: 'lab_tasks_v2',
  USERS: 'lab_users_v2', // v2 to avoid conflicts with original code
};