import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertScheduleSchema, 
  insertTimeBlockSchema, 
  insertTaskTemplateSchema,
  insertUserPreferencesSchema,
  insertProgressStatsSchema
} from "@shared/schema";
import { format } from "date-fns";

export async function registerRoutes(app: Express): Promise<Server> {
  // Schedule routes
  app.get("/api/schedules", async (req, res) => {
    try {
      const schedules = await storage.getAllSchedules();
      res.json(schedules);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch schedules" });
    }
  });

  app.get("/api/schedules/date/:date", async (req, res) => {
    try {
      const { date } = req.params;
      const schedule = await storage.getScheduleByDate(date);
      res.json(schedule);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch schedule" });
    }
  });

  app.get("/api/schedules/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const schedule = await storage.getSchedule(id);
      if (!schedule) {
        return res.status(404).json({ message: "Schedule not found" });
      }
      res.json(schedule);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch schedule" });
    }
  });

  app.post("/api/schedules", async (req, res) => {
    try {
      const validatedData = insertScheduleSchema.parse(req.body);
      const schedule = await storage.createSchedule(validatedData);
      res.status(201).json(schedule);
    } catch (error) {
      res.status(400).json({ message: "Invalid schedule data" });
    }
  });

  app.patch("/api/schedules/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const schedule = await storage.updateSchedule(id, updates);
      if (!schedule) {
        return res.status(404).json({ message: "Schedule not found" });
      }
      res.json(schedule);
    } catch (error) {
      res.status(500).json({ message: "Failed to update schedule" });
    }
  });

  app.delete("/api/schedules/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteSchedule(id);
      if (!success) {
        return res.status(404).json({ message: "Schedule not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete schedule" });
    }
  });

  // Time block routes
  app.get("/api/schedules/:scheduleId/timeblocks", async (req, res) => {
    try {
      const { scheduleId } = req.params;
      const timeBlocks = await storage.getTimeBlocksBySchedule(scheduleId);
      res.json(timeBlocks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch time blocks" });
    }
  });

  app.post("/api/timeblocks", async (req, res) => {
    try {
      const validatedData = insertTimeBlockSchema.parse(req.body);
      const timeBlock = await storage.createTimeBlock(validatedData);
      res.status(201).json(timeBlock);
    } catch (error) {
      res.status(400).json({ message: "Invalid time block data" });
    }
  });

  app.patch("/api/timeblocks/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const timeBlock = await storage.updateTimeBlock(id, updates);
      if (!timeBlock) {
        return res.status(404).json({ message: "Time block not found" });
      }
      res.json(timeBlock);
    } catch (error) {
      res.status(500).json({ message: "Failed to update time block" });
    }
  });

  app.delete("/api/timeblocks/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteTimeBlock(id);
      if (!success) {
        return res.status(404).json({ message: "Time block not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete time block" });
    }
  });

  // Task template routes
  app.get("/api/task-templates", async (req, res) => {
    try {
      const templates = await storage.getAllTaskTemplates();
      res.json(templates);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch task templates" });
    }
  });

  app.post("/api/task-templates", async (req, res) => {
    try {
      const validatedData = insertTaskTemplateSchema.parse(req.body);
      const template = await storage.createTaskTemplate(validatedData);
      res.status(201).json(template);
    } catch (error) {
      res.status(400).json({ message: "Invalid task template data" });
    }
  });

  app.patch("/api/task-templates/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const template = await storage.updateTaskTemplate(id, updates);
      if (!template) {
        return res.status(404).json({ message: "Task template not found" });
      }
      res.json(template);
    } catch (error) {
      res.status(500).json({ message: "Failed to update task template" });
    }
  });

  app.delete("/api/task-templates/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteTaskTemplate(id);
      if (!success) {
        return res.status(404).json({ message: "Task template not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete task template" });
    }
  });

  // User preferences routes
  app.get("/api/preferences", async (req, res) => {
    try {
      const preferences = await storage.getUserPreferences("default");
      res.json(preferences);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch preferences" });
    }
  });

  app.patch("/api/preferences", async (req, res) => {
    try {
      const updates = req.body;
      const preferences = await storage.updateUserPreferences("default", updates);
      res.json(preferences);
    } catch (error) {
      res.status(500).json({ message: "Failed to update preferences" });
    }
  });

  // Progress stats routes
  app.get("/api/progress/:date", async (req, res) => {
    try {
      const { date } = req.params;
      const stats = await storage.getProgressStats(date);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch progress stats" });
    }
  });

  app.patch("/api/progress/:date", async (req, res) => {
    try {
      const { date } = req.params;
      const updates = req.body;
      const stats = await storage.updateProgressStats(date, updates);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to update progress stats" });
    }
  });

  app.get("/api/progress/range/:startDate/:endDate", async (req, res) => {
    try {
      const { startDate, endDate } = req.params;
      const stats = await storage.getProgressStatsRange(startDate, endDate);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch progress stats range" });
    }
  });

  // Today's schedule helper endpoint
  app.get("/api/today", async (req, res) => {
    try {
      const today = format(new Date(), "yyyy-MM-dd");
      let schedule = await storage.getScheduleByDate(today);
      
      if (!schedule) {
        // Create today's schedule if it doesn't exist
        schedule = await storage.createSchedule({
          name: `Schedule for ${today}`,
          date: today
        });
      }

      const timeBlocks = await storage.getTimeBlocksBySchedule(schedule.id);
      const progressStats = await storage.getProgressStats(today);

      res.json({
        schedule,
        timeBlocks,
        progressStats
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch today's data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
