import { useParams } from "wouter";
import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import ChatContainer from "@/components/chat/chat-container";
import type { ChatSession, Message, ChatStats } from "@shared/schema";

export default function ChatPage() {
  const { sessionId } = useParams<{ sessionId?: string }>();
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(sessionId || null);
  const queryClient = useQueryClient();

  // Create new session if none provided
  const createSessionMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/chat/sessions", {
        title: "New Basketball Chat"
      });
      return response.json();
    },
    onSuccess: (session: ChatSession) => {
      setCurrentSessionId(session.id);
      queryClient.invalidateQueries({ queryKey: ["/api/chat/sessions"] });
    },
  });

  // Fetch current session
  const { data: session, isLoading: sessionLoading } = useQuery<ChatSession>({
    queryKey: ["/api/chat/sessions", currentSessionId],
    enabled: !!currentSessionId,
  });

  // Fetch messages for current session
  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["/api/chat/sessions", currentSessionId, "messages"],
    enabled: !!currentSessionId,
  });

  // Fetch stats for current session
  const { data: stats, isLoading: statsLoading } = useQuery<ChatStats>({
    queryKey: ["/api/chat/sessions", currentSessionId, "stats"],
    enabled: !!currentSessionId,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      if (!currentSessionId) throw new Error("No active session");
      const response = await apiRequest("POST", `/api/chat/sessions/${currentSessionId}/messages`, {
        content,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        queryKey: ["/api/chat/sessions", currentSessionId, "messages"] 
      });
      queryClient.invalidateQueries({ 
        queryKey: ["/api/chat/sessions", currentSessionId, "stats"] 
      });
    },
  });

  // Create initial session if none exists
  useEffect(() => {
    if (!sessionId && !currentSessionId && !createSessionMutation.isPending) {
      createSessionMutation.mutate();
    }
  }, [sessionId, currentSessionId, createSessionMutation.isPending, createSessionMutation.mutate]);

  const handleSendMessage = (content: string) => {
    if (content.trim()) {
      sendMessageMutation.mutate(content);
    }
  };

  const isLoading = sessionLoading || messagesLoading || statsLoading || createSessionMutation.isPending;

  return (
    <div className="h-screen bg-background">
      <ChatContainer
        session={session}
        messages={messages}
        stats={stats}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
        isSending={sendMessageMutation.isPending}
        error={sendMessageMutation.error as Error | null}
      />
    </div>
  );
}
