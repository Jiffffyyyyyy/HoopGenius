import { Volleyball } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="flex items-start space-x-3 typing-indicator" data-testid="typing-indicator">
      <div className="w-8 h-8 basketball-gradient rounded-full flex items-center justify-center flex-shrink-0">
        <Volleyball className="text-white text-sm" />
      </div>
      <div className="flex-1">
        <div className="chat-bubble-ai rounded-2xl rounded-tl-sm p-4 max-w-xs">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        </div>
        <div className="text-xs text-muted-foreground mt-1">BasketballGPT is typing...</div>
      </div>
    </div>
  );
}
