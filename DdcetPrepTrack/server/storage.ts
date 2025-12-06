import { type Task, type InsertTask, type UpdateTask, type TaskWithSubtasks } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllTasks(): Promise<Task[]>;
  getTaskById(id: string): Promise<Task | undefined>;
  getTasksByParentId(parentId: string | null): Promise<Task[]>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, updates: UpdateTask): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;
  getTasksWithSubtasks(): Promise<TaskWithSubtasks[]>;
}

export class MemStorage implements IStorage {
  private tasks: Map<string, Task>;

  constructor() {
    this.tasks = new Map();
  }

  async getAllTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values());
  }

  async getTaskById(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async getTasksByParentId(parentId: string | null): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(
      (task) => task.parentId === parentId
    );
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      id,
      name: insertTask.name,
      description: insertTask.description || null,
      targetDate: insertTask.targetDate,
      completed: insertTask.completed ?? false,
      assignedToday: insertTask.assignedToday ?? false,
      completedDate: insertTask.completedDate || null,
      parentId: insertTask.parentId || null,
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: UpdateTask): Promise<Task | undefined> {
    const existingTask = this.tasks.get(id);
    if (!existingTask) return undefined;

    const updatedTask: Task = {
      ...existingTask,
      ...updates,
      id: existingTask.id,
    };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    const childTasks = await this.getTasksByParentId(id);
    for (const child of childTasks) {
      await this.deleteTask(child.id);
    }
    return this.tasks.delete(id);
  }

  async getTasksWithSubtasks(): Promise<TaskWithSubtasks[]> {
    const allTasks = await this.getAllTasks();
    
    const buildTree = (parentId: string | null): TaskWithSubtasks[] => {
      return allTasks
        .filter((task) => task.parentId === parentId)
        .map((task) => ({
          ...task,
          subtasks: buildTree(task.id),
        }));
    };

    return buildTree(null);
  }
}

export const storage = new MemStorage();
