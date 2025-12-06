import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTaskSchema, updateTaskSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/tasks", async (req, res) => {
    try {
      const tasks = await storage.getTasksWithSubtasks();
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  app.get("/api/tasks/:id", async (req, res) => {
    try {
      const task = await storage.getTaskById(req.params.id);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      
      const allTasks = await storage.getAllTasks();
      const buildTree = (parentId: string): any[] => {
        return allTasks
          .filter((t) => t.parentId === parentId)
          .map((t) => ({
            ...t,
            subtasks: buildTree(t.id),
          }));
      };
      
      const taskWithSubtasks = {
        ...task,
        subtasks: buildTree(task.id),
      };
      
      res.json(taskWithSubtasks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch task" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(validatedData);
      res.status(201).json(task);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create task" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const validatedData = updateTaskSchema.parse(req.body);
      const task = await storage.updateTask(req.params.id, validatedData);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to update task" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTask(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete task" });
    }
  });

  app.post("/api/tasks/:id/toggle-complete", async (req, res) => {
    try {
      const task = await storage.getTaskById(req.params.id);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      
      const newCompleted = !task.completed;
      const completedDate = newCompleted ? new Date().toISOString().split("T")[0] : null;
      
      const updatedTask = await storage.updateTask(req.params.id, {
        completed: newCompleted,
        completedDate,
      });
      
      res.json(updatedTask);
    } catch (error) {
      res.status(500).json({ error: "Failed to toggle task completion" });
    }
  });

  app.post("/api/tasks/:id/toggle-today", async (req, res) => {
    try {
      const task = await storage.getTaskById(req.params.id);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      
      const updatedTask = await storage.updateTask(req.params.id, {
        assignedToday: !task.assignedToday,
      });
      
      res.json(updatedTask);
    } catch (error) {
      res.status(500).json({ error: "Failed to toggle today assignment" });
    }
  });

  return httpServer;
}
