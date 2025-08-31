import { type User, type InsertUser, type ChatSession, type InsertChatSession, type Message, type InsertMessage, type ChatStats, type InsertChatStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Chat session methods
  createChatSession(session: InsertChatSession): Promise<ChatSession>;
  getChatSession(id: string): Promise<ChatSession | undefined>;
  getChatSessions(): Promise<ChatSession[]>;
  
  // Message methods
  createMessage(message: InsertMessage): Promise<Message>;
  getMessagesBySession(sessionId: string): Promise<Message[]>;
  
  // Stats methods
  getChatStats(sessionId: string): Promise<ChatStats | undefined>;
  updateChatStats(sessionId: string, stats: Partial<InsertChatStats>): Promise<ChatStats>;
  createChatStats(stats: InsertChatStats): Promise<ChatStats>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private chatSessions: Map<string, ChatSession>;
  private messages: Map<string, Message>;
  private chatStats: Map<string, ChatStats>;

  constructor() {
    this.users = new Map();
    this.chatSessions = new Map();
    this.messages = new Map();
    this.chatStats = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createChatSession(insertSession: InsertChatSession): Promise<ChatSession> {
    const id = randomUUID();
    const now = new Date();
    const session: ChatSession = {
      ...insertSession,
      id,
      userId: null,
      createdAt: now,
      updatedAt: now,
      title: insertSession.title || null,
    };
    this.chatSessions.set(id, session);
    
    // Initialize stats for new session
    await this.createChatStats({
      sessionId: id,
      roastsSurvived: 0,
      nephewsDefeated: 0,
      impossiblePlays: 999,
      egoRemaining: 100,
    });
    
    return session;
  }

  async getChatSession(id: string): Promise<ChatSession | undefined> {
    return this.chatSessions.get(id);
  }

  async getChatSessions(): Promise<ChatSession[]> {
    return Array.from(this.chatSessions.values()).sort(
      (a, b) => b.updatedAt!.getTime() - a.updatedAt!.getTime()
    );
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      timestamp: new Date(),
    };
    this.messages.set(id, message);

    // Update session timestamp
    const session = this.chatSessions.get(insertMessage.sessionId);
    if (session) {
      session.updatedAt = new Date();
      this.chatSessions.set(insertMessage.sessionId, session);
    }

    return message;
  }

  async getMessagesBySession(sessionId: string): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter((message) => message.sessionId === sessionId)
      .sort((a, b) => a.timestamp!.getTime() - b.timestamp!.getTime());
  }

  async getChatStats(sessionId: string): Promise<ChatStats | undefined> {
    return Array.from(this.chatStats.values()).find(
      (stats) => stats.sessionId === sessionId
    );
  }

  async updateChatStats(sessionId: string, updates: Partial<InsertChatStats>): Promise<ChatStats> {
    const existing = await this.getChatStats(sessionId);
    if (existing) {
      const updated = { ...existing, ...updates };
      this.chatStats.set(existing.id, updated);
      return updated;
    }
    
    // Create new if doesn't exist
    return this.createChatStats({
      sessionId,
      roastsSurvived: 0,
      nephewsDefeated: 0,
      impossiblePlays: 999,
      egoRemaining: 100,
      ...updates,
    });
  }

  async createChatStats(insertStats: InsertChatStats): Promise<ChatStats> {
    const id = randomUUID();
    const stats: ChatStats = { 
      ...insertStats, 
      id,
      roastsSurvived: insertStats.roastsSurvived ?? null,
      nephewsDefeated: insertStats.nephewsDefeated ?? null,
      impossiblePlays: insertStats.impossiblePlays ?? null,
      egoRemaining: insertStats.egoRemaining ?? null,
    };
    this.chatStats.set(id, stats);
    return stats;
  }
}

export const storage = new MemStorage();
