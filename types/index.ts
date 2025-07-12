/**
 * Common type definitions for the renovation tracker app
 */

/**
 * Task status options
 */
export type TaskStatus = 'not-started' | 'in-progress' | 'completed' | 'delayed';

/**
 * Task priority levels
 */
export type TaskPriority = 'low' | 'medium' | 'high';

/**
 * Task category types
 */
export type TaskCategory = 
  | 'demolition'
  | 'plumbing'
  | 'electrical'
  | 'framing'
  | 'drywall'
  | 'flooring'
  | 'painting'
  | 'cabinetry'
  | 'fixtures'
  | 'appliances'
  | 'finishing'
  | 'other';

/**
 * Task interface
 */
export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  category: TaskCategory;
  startDate?: Date;
  dueDate?: Date;
  completedDate?: Date;
  assignedTo?: string;
  estimatedHours?: number;
  actualHours?: number;
  cost?: number;
  notes?: string;
  dependencies?: string[];
  attachments?: string[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Project phase interface
 */
export interface Phase {
  id: string;
  name: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  status: TaskStatus;
  progress: number;
  tasks: string[];
  dependencies?: string[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Project interface
 */
export interface Project {
  id: string;
  name: string;
  description?: string;
  location?: string;
  startDate: Date;
  endDate: Date;
  budget?: number;
  actualCost?: number;
  status: TaskStatus;
  progress: number;
  phases: Phase[];
  tasks: Task[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User interface
 */
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'contractor' | 'worker' | 'guest';
  avatar?: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Notification interface
 */
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
  relatedTo?: {
    type: 'task' | 'phase' | 'project' | 'user';
    id: string;
  };
  createdAt: Date;
}