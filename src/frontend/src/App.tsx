import ChatPage from "@/components/ChatPage";
import SetupPage from "@/components/SetupPage";
import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const queryClient = new QueryClient();

type AppView = "setup" | "chat";

function AppInner() {
  const [view, setView] = useState<AppView>("setup");
  const [apiKeySet, setApiKeySet] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("sarvam_api_configured");
    if (stored === "true") {
      setApiKeySet(true);
      setView("chat");
    }
  }, []);

  const handleApiKeySaved = () => {
    localStorage.setItem("sarvam_api_configured", "true");
    setApiKeySet(true);
    setView("chat");
  };

  const handleGoToSettings = () => {
    setView("setup");
  };

  return (
    <div className="min-h-screen mesh-bg mandala-bg">
      {view === "setup" || !apiKeySet ? (
        <SetupPage onSaved={handleApiKeySaved} />
      ) : (
        <ChatPage onSettings={handleGoToSettings} />
      )}
      <Toaster richColors position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInner />
    </QueryClientProvider>
  );
}
