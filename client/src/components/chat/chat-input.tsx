import { useState, KeyboardEvent, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Smile } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  disabled: boolean;
  error: Error | null;
}

const quickMessages = [
  { text: "🏀 Made a 3-pointer", message: "I made a 3-pointer" },
  { text: "💪 Dunked on someone", message: "I dunked on someone" },
  { text: "🚫 Blocked a shot", message: "I blocked a shot" },
  { text: "🛡️ Played defense", message: "I played defense" },
];

export default function ChatInput({ onSendMessage, disabled, error }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSendMessage = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleQuickMessage = (quickMessage: string) => {
    if (!disabled) {
      onSendMessage(quickMessage);
    }
  };

  // Show error toast with useEffect to avoid re-render loops
  useEffect(() => {
    if (error) {
      toast({
        title: "Oops! Even BasketballGPT missed that shot.",
        description: error.message,
        variant: "destructive",
      });
    }
  }, [error, toast]);

  return (
    <div className="border-t border-border bg-card p-4">
      <div className="flex items-center space-x-3">
        <div className="flex-1 relative">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Tell Uncle about your basketball skills..."
            className="w-full bg-input border border-border rounded-xl px-4 py-3 pr-12 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200"
            disabled={disabled}
            data-testid="input-message"
          />
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors p-1"
            data-testid="button-emoji"
          >
            <Smile className="w-5 h-5" />
          </Button>
        </div>
        
        <Button
          onClick={handleSendMessage}
          disabled={disabled || !message.trim()}
          className="basketball-gradient p-3 rounded-xl hover:shadow-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
          data-testid="button-send"
        >
          <Send className="w-5 h-5 text-white" />
        </Button>
      </div>
      
      {/* Quick action buttons */}
      <div className="flex flex-wrap gap-2 mt-3">
        {quickMessages.map((quick, index) => (
          <Button
            key={index}
            variant="secondary"
            size="sm"
            onClick={() => handleQuickMessage(quick.message)}
            disabled={disabled}
            className="bg-muted hover:bg-accent text-muted-foreground hover:text-accent-foreground px-3 py-1 rounded-full text-sm transition-colors"
            data-testid={`button-quick-${index}`}
          >
            {quick.text}
          </Button>
        ))}
      </div>
    </div>
  );
}
