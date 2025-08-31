import { useEffect, useRef } from "react";
import MessageBubble from "./message-bubble.tsx";
import TypingIndicator from "./typing-indicator.tsx";
import ChatInput from "./chat-input.tsx";
import StatsOverlay from "./stats-overlay.tsx";
import { Volleyball } from "lucide-react";
import type { ChatSession, Message, ChatStats } from "@shared/schema";

interface ChatContainerProps {
  session?: ChatSession;
  messages: Message[];
  stats?: ChatStats;
  onSendMessage: (content: string) => void;
  isLoading: boolean;
  isSending: boolean;
  error: Error | null;
}

export default function ChatContainer({
  session,
  messages,
  stats,
  onSendMessage,
  isLoading,
  isSending,
  error,
}: ChatContainerProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending]);

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-card shadow-2xl border border-border">
      
      {/* Header */}
      <header className="basketball-gradient p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Volleyball className="text-white text-lg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white" data-testid="chat-title">
                BasketballGPT
              </h1>
              <p className="text-white text-opacity-80 text-sm">
                Ready to roast Uncle's basketball skills
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white text-sm font-medium" data-testid="status-online">
              Online
            </span>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div 
        className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth bg-background"
        data-testid="chat-messages"
      >
        {isLoading && messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-muted-foreground">Loading chat...</div>
          </div>
        ) : (
          <>
            {/* Welcome Message */}
            {messages.length === 0 && (
              <MessageBubble
                role="assistant"
                content="Yooo Uncle! 🏀 BasketballGPT here, ready to roast your basketball skills into the stratosphere! Tell me about your last 'amazing' play and watch me destroy your ego with some impossible nephew comparisons! 😂"
                timestamp={new Date()}
                isWelcome
              />
            )}
            
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                role={message.role as "user" | "assistant"}
                content={message.content}
                timestamp={message.timestamp!}
              />
            ))}
            
            {isSending && <TypingIndicator />}
            
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input */}
      <ChatInput 
        onSendMessage={onSendMessage}
        disabled={isLoading || isSending}
        error={error}
      />

      {/* Stats Overlay */}
      <StatsOverlay stats={stats} />
    </div>
  );
}
