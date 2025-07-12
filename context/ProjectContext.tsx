import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Project, Task, Phase } from '../types';

// Sample data for demonstration purposes
const sampleProject: Project = {
  id: '1',
  name: 'Kitchen Renovation',
  description: 'Complete kitchen remodel with new cabinets, countertops, and appliances',
  location: '123 Main St',
  startDate: new Date(2023, 5, 1), // June 1, 2023
  endDate: new Date(2023, 8, 30), // September 30, 2023
  budget: 25000,
  actualCost: 0,
  status: 'in-progress',
  progress: 35,
  phases: [],
  tasks: [],
  createdAt: new Date(2023, 4, 15), // May 15, 2023
  updatedAt: new Date(2023, 6, 10), // July 10, 2023
};

// Sample phases
const samplePhases: Phase[] = [
  {
    id: 'p1',
    name: 'Demolition',
    description: 'Remove existing cabinets, countertops, and appliances',
    startDate: new Date(2023, 5, 1), // June 1, 2023
    endDate: new Date(2023, 5, 7), // June 7, 2023
    status: 'completed',
    progress: 100,
    tasks: ['t1', 't2'],
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 5, 7), // June 7, 2023
  },
  {
    id: 'p2',
    name: 'Plumbing & Electrical',
    description: 'Update plumbing and electrical for new layout',
    startDate: new Date(2023, 5, 8), // June 8, 2023
    endDate: new Date(2023, 5, 21), // June 21, 2023
    status: 'completed',
    progress: 100,
    tasks: ['t3', 't4'],
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 5, 21), // June 21, 2023
  },
  {
    id: 'p3',
    name: 'Cabinets & Countertops',
    description: 'Install new cabinets and countertops',
    startDate: new Date(2023, 5, 22), // June 22, 2023
    endDate: new Date(2023, 6, 15), // July 15, 2023
    status: 'in-progress',
    progress: 60,
    tasks: ['t5', 't6'],
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 6, 10), // July 10, 2023
  },
  {
    id: 'p4',
    name: 'Appliances & Finishing',
    description: 'Install new appliances and finishing touches',
    startDate: new Date(2023, 6, 16), // July 16, 2023
    endDate: new Date(2023, 7, 15), // August 15, 2023
    status: 'not-started',
    progress: 0,
    tasks: ['t7', 't8', 't9'],
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 4, 15), // May 15, 2023
  },
];

// Sample tasks
const sampleTasks: Task[] = [
  {
    id: 't1',
    title: 'Remove old cabinets',
    description: 'Carefully remove existing cabinets for potential reuse or donation',
    status: 'completed',
    priority: 'high',
    category: 'demolition',
    startDate: new Date(2023, 5, 1), // June 1, 2023
    dueDate: new Date(2023, 5, 3), // June 3, 2023
    completedDate: new Date(2023, 5, 2), // June 2, 2023
    estimatedHours: 8,
    actualHours: 6,
    cost: 500,
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 5, 2), // June 2, 2023
  },
  {
    id: 't2',
    title: 'Remove countertops and backsplash',
    description: 'Remove and dispose of old countertops and backsplash',
    status: 'completed',
    priority: 'high',
    category: 'demolition',
    startDate: new Date(2023, 5, 3), // June 3, 2023
    dueDate: new Date(2023, 5, 5), // June 5, 2023
    completedDate: new Date(2023, 5, 5), // June 5, 2023
    estimatedHours: 6,
    actualHours: 8,
    cost: 300,
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 5, 5), // June 5, 2023
  },
  {
    id: 't3',
    title: 'Update plumbing for sink and dishwasher',
    description: 'Relocate plumbing lines for new sink and dishwasher locations',
    status: 'completed',
    priority: 'high',
    category: 'plumbing',
    startDate: new Date(2023, 5, 8), // June 8, 2023
    dueDate: new Date(2023, 5, 12), // June 12, 2023
    completedDate: new Date(2023, 5, 11), // June 11, 2023
    estimatedHours: 12,
    actualHours: 10,
    cost: 1200,
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 5, 11), // June 11, 2023
  },
  {
    id: 't4',
    title: 'Install new electrical outlets and lighting',
    description: 'Add new outlets and update wiring for under-cabinet lighting',
    status: 'completed',
    priority: 'high',
    category: 'electrical',
    startDate: new Date(2023, 5, 13), // June 13, 2023
    dueDate: new Date(2023, 5, 18), // June 18, 2023
    completedDate: new Date(2023, 5, 19), // June 19, 2023
    estimatedHours: 16,
    actualHours: 20,
    cost: 1800,
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 5, 19), // June 19, 2023
  },
  {
    id: 't5',
    title: 'Install base cabinets',
    description: 'Install and level all base cabinets according to design plan',
    status: 'completed',
    priority: 'high',
    category: 'cabinetry',
    startDate: new Date(2023, 5, 22), // June 22, 2023
    dueDate: new Date(2023, 5, 28), // June 28, 2023
    completedDate: new Date(2023, 5, 27), // June 27, 2023
    estimatedHours: 20,
    actualHours: 18,
    cost: 5000,
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 5, 27), // June 27, 2023
  },
  {
    id: 't6',
    title: 'Install countertops',
    description: 'Measure, cut, and install new quartz countertops',
    status: 'in-progress',
    priority: 'high',
    category: 'cabinetry',
    startDate: new Date(2023, 6, 1), // July 1, 2023
    dueDate: new Date(2023, 6, 10), // July 10, 2023
    estimatedHours: 12,
    actualHours: 8,
    cost: 3500,
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 6, 5), // July 5, 2023
  },
  {
    id: 't7',
    title: 'Install new appliances',
    description: 'Install refrigerator, stove, dishwasher, and microwave',
    status: 'not-started',
    priority: 'medium',
    category: 'appliances',
    startDate: new Date(2023, 6, 16), // July 16, 2023
    dueDate: new Date(2023, 6, 20), // July 20, 2023
    estimatedHours: 8,
    cost: 8000,
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 4, 15), // May 15, 2023
  },
  {
    id: 't8',
    title: 'Install backsplash',
    description: 'Install ceramic tile backsplash',
    status: 'not-started',
    priority: 'medium',
    category: 'finishing',
    startDate: new Date(2023, 6, 21), // July 21, 2023
    dueDate: new Date(2023, 6, 25), // July 25, 2023
    estimatedHours: 10,
    cost: 1200,
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 4, 15), // May 15, 2023
  },
  {
    id: 't9',
    title: 'Final touches and cleanup',
    description: 'Complete final details, touch-ups, and thorough cleaning',
    status: 'not-started',
    priority: 'low',
    category: 'finishing',
    startDate: new Date(2023, 7, 1), // August 1, 2023
    dueDate: new Date(2023, 7, 5), // August 5, 2023
    estimatedHours: 8,
    cost: 500,
    createdAt: new Date(2023, 4, 15), // May 15, 2023
    updatedAt: new Date(2023, 4, 15), // May 15, 2023
  },
];

// Initialize the project with phases and tasks
sampleProject.phases = samplePhases;
sampleProject.tasks = sampleTasks;

// Define the context type
type ProjectContextType = {
  project: Project;
  tasks: Task[];
  phases: Phase[];
  loading: boolean;
  error: string | null;
  updateTask: (task: Task) => void;
  addTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  updatePhase: (phase: Phase) => void;
  updateProject: (project: Partial<Project>) => void;
};

// Create the context with default values
const ProjectContext = createContext<ProjectContextType>({
  project: sampleProject,
  tasks: sampleTasks,
  phases: samplePhases,
  loading: false,
  error: null,
  updateTask: () => {},
  addTask: () => {},
  deleteTask: () => {},
  updatePhase: () => {},
  updateProject: () => {},
});

// Provider props type
type ProjectProviderProps = {
  children: ReactNode;
};

// Provider component
export const ProjectProvider = ({ children }: ProjectProviderProps) => {
  const [project, setProject] = useState<Project>(sampleProject);
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [phases, setPhases] = useState<Phase[]>(samplePhases);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // In a real app, you would fetch data from an API here
  useEffect(() => {
    // Simulate loading data
    setLoading(true);
    try {
      // In a real app, this would be an API call
      setTimeout(() => {
        setProject(sampleProject);
        setTasks(sampleTasks);
        setPhases(samplePhases);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Failed to load project data');
      setLoading(false);
    }
  }, []);

  // Update a task
  const updateTask = (updatedTask: Task) => {
    setTasks(prevTasks =>
      prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task))
    );
    // Update the task in the project as well
    setProject(prevProject => ({
      ...prevProject,
      tasks: prevProject.tasks.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      ),
      updatedAt: new Date(),
    }));
  };

  // Add a new task
  const addTask = (newTask: Task) => {
    setTasks(prevTasks => [...prevTasks, newTask]);
    // Add the task to the project as well
    setProject(prevProject => ({
      ...prevProject,
      tasks: [...prevProject.tasks, newTask],
      updatedAt: new Date(),
    }));
  };

  // Delete a task
  const deleteTask = (taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    // Remove the task from the project as well
    setProject(prevProject => ({
      ...prevProject,
      tasks: prevProject.tasks.filter(task => task.id !== taskId),
      updatedAt: new Date(),
    }));
  };

  // Update a phase
  const updatePhase = (updatedPhase: Phase) => {
    setPhases(prevPhases =>
      prevPhases.map(phase => (phase.id === updatedPhase.id ? updatedPhase : phase))
    );
    // Update the phase in the project as well
    setProject(prevProject => ({
      ...prevProject,
      phases: prevProject.phases.map(phase =>
        phase.id === updatedPhase.id ? updatedPhase : phase
      ),
      updatedAt: new Date(),
    }));
  };

  // Update project details
  const updateProject = (updates: Partial<Project>) => {
    setProject(prevProject => ({
      ...prevProject,
      ...updates,
      updatedAt: new Date(),
    }));
  };

  return (
    <ProjectContext.Provider
      value={{
        project,
        tasks,
        phases,
        loading,
        error,
        updateTask,
        addTask,
        deleteTask,
        updatePhase,
        updateProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

// Custom hook to use the project context
export const useProject = () => useContext(ProjectContext);