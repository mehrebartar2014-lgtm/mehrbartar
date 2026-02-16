import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Minimize2, Loader2, Info, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChatWidget } from "@/hooks/use-chat-widget";
import { cn } from "@/lib/utils";
const QUICK_PROMPTS = [
  "شرایط وام مسک��",
  "مشاوره مالیاتی",
  "ثبت شرکت جدید"
];
export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, input, setInput, sendMessage, isLoading, error } = useChatWidget();
  const scrollRef = useRef<HTMLDivElement>(null);
  // External listener support for opening the chat
  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('open-ai-chat', handleOpenChat);
    return () => window.removeEventListener('open-ai-chat', handleOpenChat);
  }, []);
  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTo({
          top: scrollContainer.scrollHeight,
          behavior: "smooth",
        });
      }
    }
  }, [messages, isLoading]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };
  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
  };
  return (
    <div className="fixed bottom-6 left-6 md:bottom-10 md:left-10 z-[100] flex flex-col items-start gap-4 pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
            className="w-[380px] h-[600px] max-h-[85vh] glass-card rounded-[2rem] overflow-hidden flex flex-col shadow-[0_30px_60px_rgba(0,0,0,0.6)] pointer-events-auto border-white/10"
          >
            {/* Header */}
            <div className="bg-brand-red p-5 flex items-center justify-between text-white shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base leading-tight">دستیار هوشمند مهر برتر</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] opacity-90">آماده مشاوره تخصصی</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-colors">
                <Minimize2 className="w-5 h-5" />
              </button>
            </div>
            {/* Disclaimer */}
            <div className="bg-brand-red/5 px-4 py-2 border-b border-white/5 flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-brand-red mt-0.5 shrink-0" />
              <p className="text-[10px] text-muted-foreground leading-tight">
                پاسخ‌ها توسط هوش مصنوعی تولید می‌شوند. به دلیل محدودیت دمو، تعداد درخواست‌ها محدود است.
              </p>
            </div>
            {/* Chat Body */}
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4 pb-4">
                {messages.length === 0 && (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-20 h-20 bg-brand-red/10 rounded-3xl flex items-center justify-center mx-auto mb-4 border border-brand-red/20 shadow-inner">
                      <Sparkles className="w-10 h-10 text-brand-red animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">سلام! چطور میتونم کمکتون کنم؟</h4>
                      <p className="text-xs text-muted-foreground px-4">سوالات خود را درباره خدمات بانکی، مالیاتی و ثبت شرکت بپرسید.</p>
                    </div>
                  </div>
                )}
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex gap-3 max-w-[90%]",
                      msg.role === "user" ? "mr-auto flex-row-reverse" : "ml-auto"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg shrink-0 flex items-center justify-center shadow-md",
                      msg.role === "user" ? "bg-brand-red" : "bg-white/10 border border-white/10"
                    )}>
                      {msg.role === "user" ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                    </div>
                    <div className={cn(
                      "p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm",
                      msg.role === "user"
                        ? "bg-brand-red text-white rounded-tr-none shadow-[0_4px_12px_rgba(220,38,38,0.2)]"
                        : "bg-white/5 text-foreground border border-white/10 rounded-tl-none"
                    )}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3 max-w-[85%] ml-auto">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/10">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/10">
                      <Loader2 className="w-4 h-4 animate-spin text-brand-red" />
                    </div>
                  </div>
                )}
                {error && (
                  <div className="text-center text-[10px] text-brand-red bg-brand-red/5 p-2 rounded-lg border border-brand-red/10">
                    {error}
                  </div>
                )}
              </div>
            </ScrollArea>
            {/* Footer / Input */}
            <div className="p-4 bg-brand-black/80 backdrop-blur-md border-t border-white/10 space-y-3">
              <div className="flex flex-wrap gap-2 justify-end">
                 {QUICK_PROMPTS.map(p => (
                   <button
                    key={p}
                    onClick={() => handlePromptClick(p)}
                    className="text-[10px] px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground hover:bg-brand-red/10 hover:text-brand-red hover:border-brand-red/30 transition-all"
                   >
                     {p}
                   </button>
                 ))}
              </div>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="سوال خود را اینجا بنویسید..."
                  className="flex-1 bg-white/5 border-white/10 focus-visible:ring-brand-red h-11 rounded-xl text-sm"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={isLoading || !input.trim()}
                  className="bg-brand-red hover:bg-red-700 text-white shrink-0 h-11 w-11 rounded-xl shadow-lg shadow-brand-red/20"
                >
                  <Send className="w-4 h-4 -rotate-45" />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 md:w-18 md:h-18 bg-brand-red rounded-2xl flex items-center justify-center text-white shadow-[0_15px_35px_rgba(220,38,38,0.4)] hover:scale-105 active:scale-95 transition-all pointer-events-auto group relative overflow-hidden p-4"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 group-hover:translate-x-full transition-transform duration-700 -translate-x-full" />
        {isOpen ? <X className="w-8 h-8 md:w-9 md:h-9" /> : <MessageCircle className="w-8 h-8 md:w-9 md:h-9" />}
        {!isOpen && (
          <span className="absolute top-2 right-2 w-4 h-4 bg-white rounded-full flex items-center justify-center border-2 border-brand-red shadow-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </span>
        )}
      </button>
    </div>
  );
}