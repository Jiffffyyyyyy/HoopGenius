import { formatTime } from "@/lib/utils";
import { Volleyball, User, ThumbsUp, ThumbsDown } from "lucide-react";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isWelcome?: boolean;
}

export default function MessageBubble({ role, content, timestamp, isWelcome }: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <div className={`flex items-start space-x-3 message-animation ${isUser ? "justify-end" : ""}`}>
      {!isUser && (
        <div className="w-8 h-8 basketball-gradient rounded-full flex items-center justify-center flex-shrink-0">
          <Volleyball className="text-white text-sm" />
        </div>
      )}
      
      <div className={`flex-1 ${isUser ? "flex justify-end" : ""}`}>
        <div className={`rounded-2xl p-4 max-w-xs sm:max-w-md ${
          isUser 
            ? "chat-bubble-user rounded-tr-sm" 
            : "chat-bubble-ai rounded-tl-sm"
        }`}>
          <p className={isUser ? "text-primary-foreground" : "text-foreground"}>
            {content}
          </p>
        </div>
        
        <div className={`flex items-center mt-1 space-x-2 ${isUser ? "justify-end mr-11" : ""}`}>
          <div className="flex items-center text-xs text-muted-foreground">
            {!isUser && (
              <>
                <span>BasketballGPT</span>
                <span className="mx-2">•</span>
              </>
            )}
            <span data-testid={`message-timestamp-${role}`}>
              {formatTime(timestamp)}
            </span>
            {isUser && (
              <>
                <span className="mx-2">•</span>
                <ThumbsUp className="w-3 h-3 text-primary" />
              </>
            )}
          </div>
          
          {!isUser && !isWelcome && (
            <div className="flex space-x-1">
              <button 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="button-like"
              >
                <ThumbsUp className="w-3 h-3" />
              </button>
              <button 
                className="text-muted-foreground hover:text-destructive transition-colors"
                data-testid="button-dislike"
              >
                <ThumbsDown className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {isUser && (
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
          <User className="text-accent-foreground text-sm" />
        </div>
      )}
    </div>
  );
}

function formatTime(timestamp: Date): string {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
}
