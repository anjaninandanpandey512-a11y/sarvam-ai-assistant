import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSetApiKey } from "@/hooks/useQueries";
import { ExternalLink, Key, Loader2, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface SetupPageProps {
  onSaved: () => void;
}

export default function SetupPage({ onSaved }: SetupPageProps) {
  const [apiKey, setApiKey] = useState("");
  const setApiKeyMutation = useSetApiKey();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKey.trim()) {
      toast.error("Please enter your Sarvam AI API key");
      return;
    }
    try {
      await setApiKeyMutation.mutateAsync(apiKey.trim());
      toast.success("API key saved successfully!");
      onSaved();
    } catch {
      toast.error("Failed to save API key. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.74 0.18 58) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.60 0.20 280) 0%, transparent 70%)",
          }}
        />
        {/* Geometric rings */}
        <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full border border-primary/10" />
        <div className="absolute top-1/4 left-10 w-20 h-20 rounded-full border border-primary/10 translate-x-6 translate-y-6" />
        <div className="absolute bottom-1/4 right-10 w-40 h-40 rounded-full border border-primary/10" />
        <div className="absolute bottom-1/4 right-10 w-24 h-24 rounded-full border border-primary/10 translate-x-8 translate-y-8" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative"
      >
        {/* Logo + Title */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center justify-center mb-6"
          >
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-40"
                style={{ background: "oklch(0.74 0.18 58)" }}
              />
              <img
                src="/assets/generated/sarvam-logo-transparent.dim_200x200.png"
                alt="Sarvam AI"
                className="relative w-20 h-20 object-contain"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <Badge
              variant="outline"
              className="mb-3 border-primary/30 text-primary bg-primary/10 text-xs tracking-widest uppercase font-body"
            >
              <Sparkles className="w-3 h-3 mr-1" /> Powered by Sarvam AI
            </Badge>
            <h1 className="font-display text-4xl font-bold text-foreground mb-2 tracking-tight">
              Welcome
            </h1>
            <p className="text-muted-foreground font-body text-sm leading-relaxed">
              Your intelligent multilingual AI assistant
              <br />
              supporting 10 Indian languages
            </p>
          </motion.div>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-8 saffron-glow"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 rounded-lg bg-primary/15">
              <Key className="w-4 h-4 text-primary" />
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-foreground">
                API Configuration
              </h2>
              <p className="text-xs text-muted-foreground font-body">
                One-time setup to get started
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="api-key"
                className="text-sm font-medium font-body text-foreground/90"
              >
                Sarvam AI API Key
              </Label>
              <Input
                id="api-key"
                data-ocid="setup.input"
                type="password"
                placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="bg-input/50 border-border/50 focus:border-primary/50 focus:ring-primary/20 font-body text-sm h-11 transition-all"
              />
            </div>

            <Button
              data-ocid="setup.submit_button"
              type="submit"
              disabled={setApiKeyMutation.isPending || !apiKey.trim()}
              className="w-full h-11 font-body font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
            >
              {setApiKeyMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
                </>
              ) : (
                <>
                  Get Started <Sparkles className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-5 pt-5 border-t border-border/50">
            <p className="text-xs text-muted-foreground font-body text-center">
              Don't have an API key?{" "}
              <a
                href="https://sarvam.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 inline-flex items-center gap-0.5 transition-colors"
              >
                Get yours at sarvam.ai <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="mt-6 grid grid-cols-3 gap-3"
        >
          {[
            { label: "10 Languages", icon: "🇮🇳" },
            { label: "AI Powered", icon: "✨" },
            { label: "Real-time", icon: "⚡" },
          ].map((f) => (
            <div
              key={f.label}
              className="text-center p-3 rounded-xl bg-card/40 border border-border/30"
            >
              <div className="text-xl mb-1">{f.icon}</div>
              <div className="text-xs text-muted-foreground font-body">
                {f.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
