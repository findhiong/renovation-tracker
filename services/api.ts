/**
 * API service for the renovation tracker app
 * 
 * This is a mock implementation that would be replaced with actual API calls
 * in a production environment.
 */

import { Project, Task, Phase, User } from '../types';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * API class for handling data operations
 */
class API {
  /**
   * Fetch the current project
   */
  async getProject(): Promise<Project> {
    // Simulate API call
    await delay(800);
    
    // In a real app, this would be a fetch call to an API endpoint
    const project = localStorage.getItem('project');
    if (project) {
      return JSON.parse(project);
    }
    
    throw new Error('Project not found');
  }
  
  /**
   * Update project details
   */
  async updateProject(projectData: Partial<Project>): Promise<Project> {
    // Simulate API call
    await delay(500);
    
    // In a real app, this would be a PUT/PATCH request to an API endpoint
    const projectStr = localStorage.getItem('project');
    if (!projectStr) throw new Error('Project not found');
    
    const project = JSON.parse(projectStr) as Project;
    const updatedProject = {
      ...project,
      ...projectData,
      updatedAt: new Date(),
    };
    
    localStorage.setItem('project', JSON.stringify(updatedProject));
    return updatedProject;
  }
  
  /**
   * Get all tasks for the current project
   */
  async getTasks(): Promise<Task[]> {
    // Simulate API call
    await delay(600);
    
    // In a real app, this would be a fetch call to an API endpoint
    const projectStr = localStorage.getItem('project');
    if (!projectStr) throw new Error('Project not found');
    
    const project = JSON.parse(projectStr) as Project;
    return project.tasks;
  }
  
  /**
   * Add a new task
   */
  async addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    // Simulate API call
    await delay(500);
    
    // In a real app, this would be a POST request to an API endpoint
    const projectStr = localStorage.getItem('project');
    if (!projectStr) throw new Error('Project not found');
    
    const project = JSON.parse(projectStr) as Project;
    
    // Generate a new ID (in a real app, the server would do this)
    const newTask: Task = {
      ...task,
      id: `t${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    // Add the task to the project
    const updatedProject = {
      ...project,
      tasks: [...project.tasks, newTask],
      updatedAt: new Date(),
    };
    
    localStorage.setItem('project', JSON.stringify(updatedProject));
    return newTask;
  }
  
  /**
   * Update an existing task
   */
  async updateTask(taskId: string, taskData: Partial<Task>): Promise<Task> {
    // Simulate API call
    await delay(500);
    
    // In a real app, this would be a PUT/PATCH request to an API endpoint
    const projectStr = localStorage.getItem('project');
    if (!projectStr) throw new Error('Project not found');
    
    const project = JSON.parse(projectStr) as Project;
    
    // Find the task to update
    const taskIndex = project.tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) throw new Error('Task not found');
    
    // Update the task
    const updatedTask = {
      ...project.tasks[taskIndex],
      ...taskData,
      updatedAt: new Date(),
    };
    
    // Update the project with the updated task
    const updatedTasks = [...project.tasks];
    updatedTasks[taskIndex] = updatedTask;
    
    const updatedProject = {
      ...project,
      tasks: updatedTasks,
      updatedAt: new Date(),
    };
    
    localStorage.setItem('project', JSON.stringify(updatedProject));
    return updatedTask;
  }
  
  /**
   * Delete a task
   */
  async deleteTask(taskId: string): Promise<void> {
    // Simulate API call
    await delay(500);
    
    // In a real app, this would be a DELETE request to an API endpoint
    const projectStr = localStorage.getItem('project');
    if (!projectStr) throw new Error('Project not found');
    
    const project = JSON.parse(projectStr) as Project;
    
    // Remove the task from the project
    const updatedProject = {
      ...project,
      tasks: project.tasks.filter(t => t.id !== taskId),
      updatedAt: new Date(),
    };
    
    localStorage.setItem('project', JSON.stringify(updatedProject));
  }
  
  /**
   * Get all phases for the current project
   */
  async getPhases(): Promise<Phase[]> {
    // Simulate API call
    await delay(600);
    
    // In a real app, this would be a fetch call to an API endpoint
    const projectStr = localStorage.getItem('project');
    if (!projectStr) throw new Error('Project not found');
    
    const project = JSON.parse(projectStr) as Project;
    return project.phases;
  }
  
  /**
   * Update a phase
   */
  async updatePhase(phaseId: string, phaseData: Partial<Phase>): Promise<Phase> {
    // Simulate API call
    await delay(500);
    
    // In a real app, this would be a PUT/PATCH request to an API endpoint
    const projectStr = localStorage.getItem('project');
    if (!projectStr) throw new Error('Project not found');
    
    const project = JSON.parse(projectStr) as Project;
    
    // Find the phase to update
    const phaseIndex = project.phases.findIndex(p => p.id === phaseId);
    if (phaseIndex === -1) throw new Error('Phase not found');
    
    // Update the phase
    const updatedPhase = {
      ...project.phases[phaseIndex],
      ...phaseData,
      updatedAt: new Date(),
    };
    
    // Update the project with the updated phase
    const updatedPhases = [...project.phases];
    updatedPhases[phaseIndex] = updatedPhase;
    
    const updatedProject = {
      ...project,
      phases: updatedPhases,
      updatedAt: new Date(),
    };
    
    localStorage.setItem('project', JSON.stringify(updatedProject));
    return updatedPhase;
  }
  
  /**
   * Get user profile
   */
  async getUserProfile(): Promise<User> {
    // Simulate API call
    await delay(400);
    
    // In a real app, this would be a fetch call to an API endpoint
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    
    // Return a default user if none exists
    const defaultUser: User = {
      id: 'u1',
      name: 'Demo User',
      email: 'demo@example.com',
      role: 'owner',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    localStorage.setItem('user', JSON.stringify(defaultUser));
    return defaultUser;
  }
}

// Export a singleton instance
export const api = new API();