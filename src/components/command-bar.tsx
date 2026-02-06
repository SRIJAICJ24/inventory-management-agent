"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { Bot, Sparkles, ArrowUp, X } from "lucide-react";
import { useStore } from "@/hooks/use-store";

interface CommandResponse {
  id: string;
  input: string;
  output: string;
}

export function CommandBar() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandResponse[]>([]);
  const { processCommand, products } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const handleSubmit = () => {
    if (!input.trim()) return;
    const output = processCommand(input);
    setHistory((h) => [
      { id: `${Date.now()}`, input, output },
      ...h,
    ]);
    setInput("");
  };

  const suggestions = [
    "add 20 MacBooks",
    "remove 5 iPhones",
    "set iPad to 50",
    "reorder airpods",
    "status",
  ];

  return (
    <>
      {/* Trigger button - desktop */}
      <button
        onClick={() => setOpen(true)}
        className="hidden md:flex items-center gap-2 h-9 w-full max-w-sm rounded-lg border border-border/50 bg-secondary/50 px-3 text-sm text-muted-foreground hover:bg-secondary hover:border-border transition-all"
      >
        <Bot className="h-4 w-4 text-emerald" />
        <span className="flex-1 text-left">Ask the agent...</span>
        <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      {/* Mobile trigger - fixed at bottom */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed bottom-4 left-4 right-4 z-40 flex items-center gap-2 h-12 rounded-xl border border-border/50 bg-card/95 backdrop-blur-xl px-4 text-sm text-muted-foreground shadow-2xl shadow-black/50"
      >
        <Bot className="h-4 w-4 text-emerald" />
        <span className="flex-1 text-left">Ask the agent...</span>
        <div className="h-6 w-6 rounded-full bg-emerald/20 flex items-center justify-center">
          <Sparkles className="h-3 w-3 text-emerald" />
        </div>
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-[15vh] w-full max-w-xl px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-hidden rounded-xl border border-border/50 bg-card shadow-2xl shadow-black/50">
                {/* Input area */}
                <div className="flex items-center gap-3 border-b border-border/50 px-4">
                  <Bot className="h-5 w-5 text-emerald shrink-0" />
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSubmit();
                    }}
                    placeholder="Try: add 20 MacBooks, remove 5 iPhones, status..."
                    className="flex-1 bg-transparent py-4 text-sm text-foreground placeholder:text-muted-foreground outline-none"
                  />
                  {input ? (
                    <button
                      onClick={handleSubmit}
                      className="h-7 w-7 rounded-lg bg-emerald/20 flex items-center justify-center hover:bg-emerald/30 transition-colors"
                    >
                      <ArrowUp className="h-4 w-4 text-emerald" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setOpen(false)}
                      className="h-7 w-7 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
                    >
                      <X className="h-3.5 w-3.5 text-muted-foreground" />
                    </button>
                  )}
                </div>

                {/* Response history */}
                {history.length > 0 && (
                  <div className="max-h-48 overflow-y-auto border-b border-border/50">
                    {history.slice(0, 5).map((item) => (
                      <div key={item.id} className="px-4 py-3 border-b border-border/30 last:border-0">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                          <Sparkles className="h-3 w-3 text-emerald" />
                          <span className="font-mono">{item.input}</span>
                        </div>
                        <p className="text-sm text-foreground/90">{item.output}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick suggestions */}
                <div className="p-3">
                  <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-wider mb-2 px-1">
                    Suggestions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          setInput(s);
                          inputRef.current?.focus();
                        }}
                        className="text-xs px-2.5 py-1.5 rounded-md border border-border/50 bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground hover:border-border transition-all"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="border-t border-border/30 px-4 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/50">
                    <Bot className="h-3 w-3" />
                    <span>Oasis Agent</span>
                  </div>
                  <div className="flex gap-1">
                    <kbd className="h-5 px-1.5 rounded border border-border/50 bg-muted/50 text-[10px] font-mono text-muted-foreground/50 flex items-center">
                      Enter
                    </kbd>
                    <span className="text-[10px] text-muted-foreground/30 flex items-center">to run</span>
                    <kbd className="h-5 px-1.5 rounded border border-border/50 bg-muted/50 text-[10px] font-mono text-muted-foreground/50 flex items-center ml-2">
                      Esc
                    </kbd>
                    <span className="text-[10px] text-muted-foreground/30 flex items-center">to close</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
