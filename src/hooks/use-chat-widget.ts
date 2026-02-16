import { useState, useCallback, useRef } from "react";
import { chatService } from "@/lib/chat";
import type { Message } from "../../worker/types";
export function useChatWidget() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Track current session ID
  const sessionIdRef = useRef<string>(chatService.getSessionId());
  const sendMessage = useCallback(async () => {
    if (!input.trim() || isLoading) return;
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: input,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setError(null);
    let assistantContent = "";
    try {
      // First ensure session is created if it's the first message
      if (messages.length === 0) {
        await chatService.createSession(`گفتگو: ${input.slice(0, 20)}...`, sessionIdRef.current, input);
      }
      await chatService.sendMessage(
        input,
        undefined, // use default model
        (chunk) => {
          assistantContent += chunk;
          // Note: In a production app with streaming, we'd update a "streaming" message in real-time.
          // For this widget, we collect the content and finalize.
        }
      );
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: assistantContent || "متأسفم، نتوانستم پاسخی دریافت کنم.",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error("Chat error:", err);
      setError("متأسفانه خطایی در دریافت پاسخ رخ داد.");
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages.length]);
  const clearMessages = useCallback(async () => {
    await chatService.clearMessages();
    setMessages([]);
    chatService.newSession();
    sessionIdRef.current = chatService.getSessionId();
  }, []);
  return {
    messages,
    input,
    setInput,
    sendMessage,
    isLoading,
    error,
    clearMessages
  };
}