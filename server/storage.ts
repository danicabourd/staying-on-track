import { 
  type TimeBlock, 
  type InsertTimeBlock, 
  type Schedule, 
  type InsertSchedule,
  type TaskTemplate,
  type InsertTaskTemplate,
  type UserPreferences,
  type InsertUserPreferences,
  type ProgressStats,
  type InsertProgressStats
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Schedule operations
  getSchedule(id: string): Promise<Schedule | undefined>;
  getScheduleByDate(date: string): Promise<Schedule | undefined>;
  createSchedule(schedule: InsertSchedule): Promise<Schedule>;
  updateSchedule(id: string, schedule: Partial<Schedule>): Promise<Schedule | undefined>;
  deleteSchedule(id: string): Promise<boolean>;
  getAllSchedules(): Promise<Schedule[]>;

  // Time block operations
  getTimeBlock(id: string): Promise<TimeBlock | undefined>;
  getTimeBlocksBySchedule(scheduleId: string): Promise<TimeBlock[]>;
  createTimeBlock(timeBlock: InsertTimeBlock): Promise<TimeBlock>;
  updateTimeBlock(id: string, timeBlock: Partial<TimeBlock>): Promise<TimeBlock | undefined>;
  deleteTimeBlock(id: string): Promise<boolean>;
  
  // Task template operations
  getAllTaskTemplates(): Promise<TaskTemplate[]>;
  createTaskTemplate(template: InsertTaskTemplate): Promise<TaskTemplate>;
  updateTaskTemplate(id: string, template: Partial<TaskTemplate>): Promise<TaskTemplate | undefined>;
  deleteTaskTemplate(id: string): Promise<boolean>;

  // User preferences
  getUserPreferences(userId?: string): Promise<UserPreferences | undefined>;
  updateUserPreferences(userId: string, preferences: Partial<UserPreferences>): Promise<UserPreferences>;

  // Progress stats
  getProgressStats(date: string): Promise<ProgressStats | undefined>;
  updateProgressStats(date: string, stats: Partial<ProgressStats>): Promise<ProgressStats>;
  getProgressStatsRange(startDate: string, endDate: string): Promise<ProgressStats[]>;
}

export class MemStorage implements IStorage {
  private schedules: Map<string, Schedule> = new Map();
  private timeBlocks: Map<string, TimeBlock> = new Map();
  private taskTemplates: Map<string, TaskTemplate> = new Map();
  private userPreferences: Map<string, UserPreferences> = new Map();
  private progressStats: Map<string, ProgressStats> = new Map();

  constructor() {
    // Initialize with some default task templates
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    const defaultTemplates: InsertTaskTemplate[] = [
      {
        name: "Deep Work Session",
        description: "Focused work on important tasks",
        estimatedDuration: 90,
        category: "work",
        priority: "high"
      },
      {
        name: "Email Check",
        description: "Review and respond to emails",
        estimatedDuration: 30,
        category: "work",
        priority: "medium"
      },
      {
        name: "Code Review",
        description: "Review team code submissions",
        estimatedDuration: 45,
        category: "work",
        priority: "medium"
      },
      {
        name: "Morning Routine",
        description: "Coffee, breakfast, and preparation",
        estimatedDuration: 30,
        category: "break",
        priority: "low"
      },
      {
        name: "Exercise",
        description: "Physical activity and movement",
        estimatedDuration: 60,
        category: "personal",
        priority: "medium"
      },
      {
        name: "Meditation",
        description: "Mindfulness and relaxation",
        estimatedDuration: 15,
        category: "break",
        priority: "low"
      },
      {
        name: "Grocery Shopping",
        description: "Weekly grocery run",
        estimatedDuration: 60,
        category: "personal",
        priority: "medium"
      }
    ];

    defaultTemplates.forEach(template => {
      this.createTaskTemplate(template);
    });

    // Initialize default user preferences
    const defaultPrefs: InsertUserPreferences = {
      userId: "default",
      workingHours: { start: "08:00", end: "18:00" },
      breakInterval: 90,
      notifications: true,
      theme: "light"
    };
    this.updateUserPreferences("default", defaultPrefs);
  }

  // Schedule operations
  async getSchedule(id: string): Promise<Schedule | undefined> {
    return this.schedules.get(id);
  }

  async getScheduleByDate(date: string): Promise<Schedule | undefined> {
    return Array.from(this.schedules.values()).find(schedule => schedule.date === date);
  }

  async createSchedule(insertSchedule: InsertSchedule): Promise<Schedule> {
    const id = randomUUID();
    const now = new Date();
    const schedule: Schedule = {
      ...insertSchedule,
      id,
      createdAt: now,
      updatedAt: now
    };
    this.schedules.set(id, schedule);
    return schedule;
  }

  async updateSchedule(id: string, updates: Partial<Schedule>): Promise<Schedule | undefined> {
    const schedule = this.schedules.get(id);
    if (!schedule) return undefined;
    
    const updated = { ...schedule, ...updates, updatedAt: new Date() };
    this.schedules.set(id, updated);
    return updated;
  }

  async deleteSchedule(id: string): Promise<boolean> {
    return this.schedules.delete(id);
  }

  async getAllSchedules(): Promise<Schedule[]> {
    return Array.from(this.schedules.values());
  }

  // Time block operations
  async getTimeBlock(id: string): Promise<TimeBlock | undefined> {
    return this.timeBlocks.get(id);
  }

  async getTimeBlocksBySchedule(scheduleId: string): Promise<TimeBlock[]> {
    return Array.from(this.timeBlocks.values())
      .filter(block => block.scheduleId === scheduleId)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }

  async createTimeBlock(insertTimeBlock: InsertTimeBlock): Promise<TimeBlock> {
    const id = randomUUID();
    const timeBlock: TimeBlock = {
      ...insertTimeBlock,
      id,
      completed: false,
      createdAt: new Date()
    };
    this.timeBlocks.set(id, timeBlock);
    return timeBlock;
  }

  async updateTimeBlock(id: string, updates: Partial<TimeBlock>): Promise<TimeBlock | undefined> {
    const timeBlock = this.timeBlocks.get(id);
    if (!timeBlock) return undefined;
    
    const updated = { ...timeBlock, ...updates };
    this.timeBlocks.set(id, updated);
    return updated;
  }

  async deleteTimeBlock(id: string): Promise<boolean> {
    return this.timeBlocks.delete(id);
  }

  // Task template operations
  async getAllTaskTemplates(): Promise<TaskTemplate[]> {
    return Array.from(this.taskTemplates.values());
  }

  async createTaskTemplate(insertTemplate: InsertTaskTemplate): Promise<TaskTemplate> {
    const id = randomUUID();
    const template: TaskTemplate = {
      ...insertTemplate,
      id,
      createdAt: new Date()
    };
    this.taskTemplates.set(id, template);
    return template;
  }

  async updateTaskTemplate(id: string, updates: Partial<TaskTemplate>): Promise<TaskTemplate | undefined> {
    const template = this.taskTemplates.get(id);
    if (!template) return undefined;
    
    const updated = { ...template, ...updates };
    this.taskTemplates.set(id, updated);
    return updated;
  }

  async deleteTaskTemplate(id: string): Promise<boolean> {
    return this.taskTemplates.delete(id);
  }

  // User preferences
  async getUserPreferences(userId = "default"): Promise<UserPreferences | undefined> {
    return this.userPreferences.get(userId);
  }

  async updateUserPreferences(userId: string, updates: Partial<UserPreferences>): Promise<UserPreferences> {
    const existing = this.userPreferences.get(userId);
    const id = existing?.id || randomUUID();
    const preferences: UserPreferences = {
      id,
      userId,
      workingHours: { start: "08:00", end: "18:00" },
      breakInterval: 90,
      notifications: true,
      theme: "light",
      ...existing,
      ...updates
    };
    this.userPreferences.set(userId, preferences);
    return preferences;
  }

  // Progress stats
  async getProgressStats(date: string): Promise<ProgressStats | undefined> {
    return this.progressStats.get(date);
  }

  async updateProgressStats(date: string, updates: Partial<ProgressStats>): Promise<ProgressStats> {
    const existing = this.progressStats.get(date);
    const id = existing?.id || randomUUID();
    const stats: ProgressStats = {
      id,
      date,
      totalTasks: 0,
      completedTasks: 0,
      workTasks: 0,
      personalTasks: 0,
      breakTasks: 0,
      focusStreak: 0,
      ...existing,
      ...updates
    };
    this.progressStats.set(date, stats);
    return stats;
  }

  async getProgressStatsRange(startDate: string, endDate: string): Promise<ProgressStats[]> {
    return Array.from(this.progressStats.values())
      .filter(stats => stats.date >= startDate && stats.date <= endDate)
      .sort((a, b) => a.date.localeCompare(b.date));
  }
}

export const storage = new MemStorage();
