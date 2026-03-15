import type { Message } from "@/components/ChatPage";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

interface ChatMessageProps {
  message: Message;
  index: number;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ChatMessage({ message, index }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.25,
        delay: index === 0 ? 0 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`flex items-end gap-2.5 ${
        isUser ? "flex-row-reverse" : "flex-row"
      } mb-4`}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden border border-primary/30 bg-card">
          <img
            src="/assets/generated/sarvam-logo-transparent.dim_200x200.png"
            alt="Sarvam AI"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div
        className={`flex flex-col gap-1 max-w-[75%] ${
          isUser ? "items-end" : "items-start"
        }`}
      >
        {/* Role label */}
        <div className="flex items-center gap-1.5 px-1">
          {!isUser && (
            <Badge
              variant="outline"
              className="text-xs py-0 px-1.5 border-primary/30 text-primary bg-primary/10 font-body"
            >
              Sarvam AI
            </Badge>
          )}
          <span className="text-xs text-muted-foreground/60 font-body">
            {formatTime(message.timestamp)}
          </span>
          {isUser && (
            <span className="text-xs text-muted-foreground/60 font-body">
              You
            </span>
          )}
        </div>

        {/* Bubble */}
        <div
          className={`px-4 py-3 text-sm font-body leading-relaxed ${
            isUser
              ? "rounded-2xl rounded-tr-sm text-primary-foreground"
              : "rounded-2xl rounded-tl-sm text-card-foreground"
          }`}
          style={{
            background: isUser
              ? "oklch(0.74 0.18 58)"
              : "oklch(0.17 0.025 265)",
            border: isUser ? "none" : "1px solid oklch(0.25 0.03 265)",
          }}
        >
          {message.content}
        </div>
      </div>
    </motion.div>
  );
}
