import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Minimize2, Loader2, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChatWidget } from "@/hooks/use-chat-widget";
import { cn } from "@/lib/utils";
export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, input, setInput, sendMessage, isLoading, error } = useChatWidget();
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isLoading]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };
  return (
    <div className="fixed bottom-6 left-6 z-[100] flex flex-col items-start gap-4 pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-[380px] h-[550px] max-h-[80vh] glass-card rounded-3xl overflow-hidden flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto"
          >
            {/* Header */}
            <div className="bg-brand-red p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">دستیار هوشمند مهر برتر</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] opacity-80">آنلاین و آماده پاسخگویی</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-lg transition-colors">
                <Minimize2 className="w-5 h-5" />
              </button>
            </div>
            {/* Disclaimer */}
            <div className="bg-brand-red/5 px-4 py-2 border-b border-white/5 flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-brand-red mt-0.5" />
              <p className="text-[10px] text-muted-foreground leading-tight">
                این سیستم از هوش مصنوعی استفاده می‌کند. به دلیل محدودیت منابع دمو، تعداد درخواست‌ها محدود می‌باشد.
              </p>
            </div>
            {/* Chat Body */}
            <ScrollArea className="flex-1 p-4" viewportRef={scrollRef}>
              <div className="space-y-4">
                {messages.length === 0 && (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Bot className="w-8 h-8 text-brand-red" />
                    </div>
                    <p className="text-sm text-muted-foreground">چطور می‌توانم به ��ما کمک کنم؟</p>
                    <p className="text-[10px] text-muted-foreground mt-1">مثلاً بپرسید: شرایط دریافت وام مسکن چیست؟</p>
                  </div>
                )}
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex gap-3 max-w-[85%]",
                      msg.role === "user" ? "mr-auto flex-row-reverse" : "ml-auto"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full shrink-0 flex items-center justify-center",
                      msg.role === "user" ? "bg-brand-red" : "bg-white/10"
                    )}>
                      {msg.role === "user" ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                    </div>
                    <div className={cn(
                      "p-3 rounded-2xl text-sm leading-relaxed",
                      msg.role === "user" 
                        ? "bg-brand-red text-white rounded-tr-none" 
                        : "bg-white/5 text-muted-foreground border border-white/5 rounded-tl-none"
                    )}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3 max-w-[85%] ml-auto">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5">
                      <Loader2 className="w-4 h-4 animate-spin text-brand-red" />
                    </div>
                  </div>
                )}
                {error && (
                  <div className="text-center text-[10px] text-brand-red bg-brand-red/5 p-2 rounded-lg">
                    خطا در برقراری ارتباط. لطفاً دوباره تلاش کنید.
                  </div>
                )}
              </div>
            </ScrollArea>
            {/* Footer / Input */}
            <form onSubmit={handleSubmit} className="p-4 bg-brand-black/50 border-t border-white/10 flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="پیام خود را بنویسید..."
                className="flex-1 bg-white/5 border-white/10 focus-visible:ring-brand-red text-sm"
              />
              <Button 
                type="submit" 
                size="icon" 
                disabled={isLoading || !input.trim()}
                className="bg-brand-red hover:bg-red-700 text-white shrink-0"
              >
                <Send className="w-4 h-4 -rotate-45" />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center text-white shadow-[0_10px_30px_rgba(220,38,38,0.4)] hover:scale-110 active:scale-90 transition-all pointer-events-auto group relative"
      >
        {isOpen ? <X className="w-8 h-8" /> : <MessageCircle className="w-8 h-8" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center border-2 border-brand-red">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </span>
        )}
      </button>
    </div>
  );
}