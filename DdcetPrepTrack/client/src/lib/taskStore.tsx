import { createContext, useContext, type ReactNode } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { TaskWithSubtasks } from "@shared/schema";

export type Task = TaskWithSubtasks;

interface TaskContextType {
  tasks: Task[];
  isLoading: boolean;
  addTask: (taskData: { name: string; description: string; targetDate: string }, parentId?: string) => void;
  toggleComplete: (id: string) => void;
  deleteTask: (id: string) => void;
  toggleAssignToday: (id: string) => void;
  getTaskById: (id: string) => Task | undefined;
  getTaskPath: (id: string) => Task[];
  updateTask: (id: string, updates: Partial<Task>) => void;
}

const TaskContext = createContext<TaskContextType | null>(null);

function findTaskById(tasks: Task[], id: string): Task | undefined {
  for (const task of tasks) {
    if (task.id === id) return task;
    if (task.subtasks) {
      const found = findTaskById(task.subtasks, id);
      if (found) return found;
    }
  }
  return undefined;
}

function getTaskPath(tasks: Task[], id: string): Task[] {
  const path: Task[] = [];
  
  const findPath = (taskList: Task[], targetId: string, currentPath: Task[]): boolean => {
    for (const task of taskList) {
      if (task.id === targetId) {
        path.push(...currentPath, task);
        return true;
      }
      if (task.subtasks) {
        if (findPath(task.subtasks, targetId, [...currentPath, task])) {
          return true;
        }
      }
    }
    return false;
  };

  findPath(tasks, id, []);
  return path;
}

export function TaskProvider({ children }: { children: ReactNode }) {
  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const createTaskMutation = useMutation({
    mutationFn: async ({ taskData, parentId }: { taskData: { name: string; description: string; targetDate: string }; parentId?: string }) => {
      const response = await apiRequest("POST", "/api/tasks", {
        ...taskData,
        parentId: parentId || null,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const toggleCompleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("POST", `/api/tasks/${id}/toggle-complete`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/tasks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const toggleAssignTodayMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("POST", `/api/tasks/${id}/toggle-today`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Task> }) => {
      const response = await apiRequest("PATCH", `/api/tasks/${id}`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const addTask = (taskData: { name: string; description: string; targetDate: string }, parentId?: string) => {
    createTaskMutation.mutate({ taskData, parentId });
  };

  const toggleComplete = (id: string) => {
    toggleCompleteMutation.mutate(id);
  };

  const deleteTask = (id: string) => {
    deleteTaskMutation.mutate(id);
  };

  const toggleAssignToday = (id: string) => {
    toggleAssignTodayMutation.mutate(id);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    updateTaskMutation.mutate({ id, updates });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        isLoading,
        addTask,
        toggleComplete,
        deleteTask,
        toggleAssignToday,
        getTaskById: (id) => findTaskById(tasks, id),
        getTaskPath: (id) => getTaskPath(tasks, id),
        updateTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}
