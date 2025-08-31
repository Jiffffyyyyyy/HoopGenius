import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateBasketballRoast } from "./services/openai";
import { insertChatSessionSchema, insertMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Create new chat session
  app.post("/api/chat/sessions", async (req, res) => {
    try {
      const data = insertChatSessionSchema.parse(req.body);
      const session = await storage.createChatSession(data);
      res.json(session);
    } catch (error) {
      res.status(400).json({ message: "Invalid session data" });
    }
  });

  // Get all chat sessions
  app.get("/api/chat/sessions", async (req, res) => {
    try {
      const sessions = await storage.getChatSessions();
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch sessions" });
    }
  });

  // Get chat session by ID
  app.get("/api/chat/sessions/:id", async (req, res) => {
    try {
      const session = await storage.getChatSession(req.params.id);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch session" });
    }
  });

  // Get messages for a session
  app.get("/api/chat/sessions/:id/messages", async (req, res) => {
    try {
      const messages = await storage.getMessagesBySession(req.params.id);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Send message and get AI response
  app.post("/api/chat/sessions/:id/messages", async (req, res) => {
    try {
      const sessionId = req.params.id;
      const { content } = req.body;

      if (!content || typeof content !== "string") {
        return res.status(400).json({ message: "Message content is required" });
      }

      // Verify session exists
      const session = await storage.getChatSession(sessionId);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }

      // Save user message
      const userMessage = await storage.createMessage({
        sessionId,
        role: "user",
        content: content.trim(),
      });

      // Get chat history for context
      const chatHistory = await storage.getMessagesBySession(sessionId);
      const historyForAI = chatHistory.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      // Generate AI response
      const aiResponse = await generateBasketballRoast(content, historyForAI);

      // Save AI message
      const aiMessage = await storage.createMessage({
        sessionId,
        role: "assistant",
        content: aiResponse.content,
      });

      // Update stats if provided
      if (aiResponse.statsUpdate) {
        await storage.updateChatStats(sessionId, aiResponse.statsUpdate);
      }

      res.json({
        userMessage,
        aiMessage,
        statsUpdate: aiResponse.statsUpdate,
      });
    } catch (error) {
      console.error("Chat message error:", error);
      res.status(500).json({ 
        message: "Failed to process message: " + (error as Error).message 
      });
    }
  });

  // Get chat stats
  app.get("/api/chat/sessions/:id/stats", async (req, res) => {
    try {
      const stats = await storage.getChatStats(req.params.id);
      if (!stats) {
        return res.status(404).json({ message: "Stats not found" });
      }
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
