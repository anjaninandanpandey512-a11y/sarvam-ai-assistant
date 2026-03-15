import ChatMessage from "@/components/ChatMessage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useSarvamChat } from "@/hooks/useQueries";
import { Globe, Send, Settings, Sparkles, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const LANGUAGES = [
  { code: "en-IN", name: "English" },
  { code: "hi-IN", name: "हिन्दी (Hindi)" },
  { code: "ta-IN", name: "தமிழ் (Tamil)" },
  { code: "te-IN", name: "తెలుగు (Telugu)" },
  { code: "kn-IN", name: "ಕನ್ನಡ (Kannada)" },
  { code: "ml-IN", name: "മലയാളം (Malayalam)" },
  { code: "bn-IN", name: "বাংলা (Bengali)" },
  { code: "gu-IN", name: "ગુજરાતી (Gujarati)" },
  { code: "mr-IN", name: "मराठी (Marathi)" },
  { code: "pa-IN", name: "ਪੰਜਾਬੀ (Punjabi)" },
];

const WELCOME_MESSAGES: Record<string, string> = {
  "en-IN":
    "Namaste! 🙏 I'm Sarvam, your AI assistant. How can I help you today?",
  "hi-IN": "नमस्ते! 🙏 मैं सर्वम हूँ, आपका AI सहायक। आज मैं आपकी कैसे मदद कर सकता हूँ?",
  "ta-IN": "வணக்கம்! 🙏 நான் சர்வம், உங்கள் AI உதவியாளர். இன்று நான் உங்களுக்கு எவ்வாறு உதவலாம்?",
  "te-IN": "నమస్కారం! 🙏 నేను సర్వమ్, మీ AI సహాయకుడు. ఈరోజు నేను మీకు ఎలా సహాయపడగలను?",
  "kn-IN":
    "ನಮಸ್ಕಾರ! 🙏 ನಾನು ಸರ್ವಮ್, ನಿಮ್ಮ AI ಸಹಾಯಕ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
  "ml-IN":
    "നമസ്കാരം! 🙏 ഞാൻ സർവം, നിങ്ങളുടെ AI അസിസ്റ്റന്റ്. ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കണം?",
  "bn-IN":
    "নমস্কার! 🙏 আমি সর্বম, আপনার AI সহকারী। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
  "gu-IN": "નમસ્તે! 🙏 હું સર્વમ, તમારો AI સહાયક. આજે હું તમારી કેવી રીતે મદદ કરી શકું?",
  "mr-IN": "नमस्कार! 🙏 मी सर्वम, तुमचा AI सहाय्यक. आज मी तुम्हाला कशी मदत करू?",
  "pa-IN": "ਨਮਸਤੇ! 🙏 ਮੈਂ ਸਰਵਮ ਹਾਂ, ਤੁਹਾਡਾ AI ਸਹਾਇਕ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
};

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatPageProps {
  onSettings: () => void;
}

export default function ChatPage({ onSettings }: ChatPageProps) {
  const [language, setLanguage] = useState<string>(
    () => localStorage.getItem("sarvam_language") || "en-IN",
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatMutation = useSarvamChat();

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll triggered by messages and typing state
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem("sarvam_language", lang);
  };

  const handleClearChat = () => {
    setMessages([]);
    toast.success("Chat cleared");
  };

  const handleSend = async () => {
    const text = input.trim();
    if (!text || chatMutation.isPending || isTyping) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const reply = await chatMutation.mutateAsync({ message: text, language });

      if (typeof reply === "string" && reply.startsWith("Error:")) {
        toast.error(reply.replace("Error:", "").trim());
      } else {
        const aiMsg: Message = {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: reply,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMsg]);
      }
    } catch {
      toast.error("Failed to get a response. Please check your API key.");
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const currentLang = LANGUAGES.find((l) => l.code === language);
  const welcomeMessage =
    WELCOME_MESSAGES[language] || WELCOME_MESSAGES["en-IN"];
  const isEmpty = messages.length === 0;

  return (
    <TooltipProvider>
      <div className="flex flex-col h-screen max-w-3xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-card/60 backdrop-blur-md sticky top-0 z-10"
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-lg opacity-30"
                style={{ background: "oklch(0.74 0.18 58)" }}
              />
              <img
                src="/assets/generated/sarvam-logo-transparent.dim_200x200.png"
                alt="Sarvam"
                className="relative w-9 h-9 object-contain"
              />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-foreground tracking-tight leading-none">
                Sarvam AI
              </h1>
              <p className="text-xs text-muted-foreground font-body leading-none mt-0.5">
                Your multilingual assistant
              </p>
            </div>
            <Badge
              variant="outline"
              className="hidden sm:inline-flex border-primary/30 text-primary bg-primary/10 text-xs"
            >
              <Sparkles className="w-3 h-3 mr-1" /> Active
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            {/* Language selector */}
            <Select value={language} onValueChange={handleLanguageChange}>
              <SelectTrigger
                data-ocid="chat.language_select"
                className="w-auto gap-1 h-9 border-border/50 bg-secondary/50 text-sm font-body min-w-[130px]"
              >
                <Globe className="w-3.5 h-3.5 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border/60">
                {LANGUAGES.map((lang) => (
                  <SelectItem
                    key={lang.code}
                    value={lang.code}
                    className="font-body text-sm"
                  >
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {messages.length > 0 && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleClearChat}
                    className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Clear chat</TooltipContent>
              </Tooltip>
            )}

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  data-ocid="chat.settings_button"
                  variant="ghost"
                  size="icon"
                  onClick={onSettings}
                  className="h-9 w-9 text-muted-foreground hover:text-foreground"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>API Settings</TooltipContent>
            </Tooltip>
          </div>
        </motion.header>

        {/* Messages area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
          <AnimatePresence mode="popLayout">
            {isEmpty ? (
              <motion.div
                key="empty"
                data-ocid="chat.empty_state"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center justify-center h-full min-h-[50vh] text-center px-4"
              >
                <div className="relative mb-6">
                  <div
                    className="absolute inset-0 rounded-full blur-3xl opacity-20"
                    style={{ background: "oklch(0.74 0.18 58)" }}
                  />
                  <img
                    src="/assets/generated/sarvam-logo-transparent.dim_200x200.png"
                    alt="Sarvam AI"
                    className="relative w-20 h-20 object-contain"
                  />
                </div>
                <div className="text-2xl font-display font-bold text-foreground mb-2 tracking-tight">
                  {currentLang?.name} Mode
                </div>
                <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xs">
                  {welcomeMessage}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg">
                  {[
                    {
                      title: "Ask anything",
                      desc: "Get answers in your language",
                      icon: "💬",
                    },
                    {
                      title: "Translate text",
                      desc: "Switch languages anytime",
                      icon: "🔄",
                    },
                    {
                      title: "Cultural context",
                      desc: "Understands Indian nuance",
                      icon: "🇮🇳",
                    },
                  ].map((tip) => (
                    <button
                      type="button"
                      key={tip.title}
                      onClick={() => setInput(tip.title)}
                      className="text-left p-4 rounded-xl border border-border/40 bg-card/40 hover:border-primary/40 hover:bg-card/70 transition-all duration-200 cursor-pointer group"
                    >
                      <div className="text-xl mb-2">{tip.icon}</div>
                      <div className="text-xs font-semibold font-body text-foreground group-hover:text-primary transition-colors">
                        {tip.title}
                      </div>
                      <div className="text-xs text-muted-foreground font-body mt-0.5">
                        {tip.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="space-y-2">
                {messages.map((msg, index) => (
                  <ChatMessage key={msg.id} message={msg} index={index} />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Typing indicator */}
          {isTyping && (
            <motion.div
              data-ocid="chat.loading_state"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="flex items-center gap-3 mt-4"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden border border-primary/30">
                <img
                  src="/assets/generated/sarvam-logo-transparent.dim_200x200.png"
                  alt="AI"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-card border border-border/50 flex items-center gap-1">
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-primary/70" />
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-primary/70" />
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-primary/70" />
              </div>
            </motion.div>
          )}
        </div>

        <Separator className="bg-border/30" />

        {/* Input area */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="px-4 py-4 bg-card/40 backdrop-blur-md"
        >
          <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-input/30 px-4 py-2 focus-within:border-primary/50 focus-within:bg-input/50 transition-all duration-200">
            <input
              ref={inputRef}
              data-ocid="chat.input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Message in ${currentLang?.name || "your language"}...`}
              className="flex-1 bg-transparent outline-none text-sm font-body text-foreground placeholder:text-muted-foreground/60 min-w-0"
            />
            <Button
              data-ocid="chat.submit_button"
              size="icon"
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="h-8 w-8 flex-shrink-0 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40 transition-all duration-200"
            >
              <Send className="w-3.5 h-3.5" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground/50 font-body text-center mt-2">
            Powered by Sarvam AI · Press Enter to send
          </p>
        </motion.div>
      </div>
    </TooltipProvider>
  );
}
