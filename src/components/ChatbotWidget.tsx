"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "What services do you offer?",
  "What are your pricing plans?",
  "How can I contact the agency?",
  "Who are the team experts?",
];

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! Welcome to Nexora Agency. How can our team help you scale today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [unread, setUnread] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Listen for Navbar triggers
  useEffect(() => {
    const handleToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ open?: boolean }>;
      if (customEvent.detail && typeof customEvent.detail.open === "boolean") {
        setIsOpen(customEvent.detail.open);
        if (customEvent.detail.open) {
          setUnread(false);
        }
      } else {
        setIsOpen((prev) => !prev);
      }
    };

    window.addEventListener("toggle-chatbot", handleToggle);
    return () => window.removeEventListener("toggle-chatbot", handleToggle);
  }, []);

  // Auto-scroll on new messages or typing indicator
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const handleSend = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text) return;

    // Add user message
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content }))
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data && data.choices && data.choices[0]) {
          setMessages((prev) => [...prev, { role: "assistant", content: data.choices[0].message.content }]);
        } else {
          throw new Error("Invalid response format");
        }
      } else {
        throw new Error("API call failed");
      }
    } catch (err) {
      console.error("Chat API error, loading mock response:", err);
      // Fallback response directly in client if route completely fails
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'm having trouble connecting to my server right now. Please check our FAQ page or fill out the contact form, and we'll reply directly!"
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend(inputValue);
    }
  };

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    setUnread(false);
  };

  // Helper to format basic markdown links, lists, and bold text into React nodes
  const formatMessage = (content: string) => {
    const lines = content.split("\n");
    return lines.map((line, idx) => {
      let temp = line;

      // Handle bullet lists
      const isBullet = line.startsWith("- ") || line.startsWith("* ");
      const isNumbered = /^\d+\.\s/.test(line);
      
      if (isBullet) {
        temp = line.substring(2);
      } else if (isNumbered) {
        temp = line.replace(/^\d+\.\s/, "");
      }

      // Match markdown bold (**text**)
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(temp)) !== null) {
        const textBefore = temp.substring(lastIndex, match.index);
        const boldText = match[1];
        if (textBefore) parts.push(textBefore);
        parts.push(<strong key={match.index} className="text-accent-gold font-bold">{boldText}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      
      const textAfter = temp.substring(lastIndex);
      if (textAfter) parts.push(textAfter);

      const displayContent = parts.length > 0 ? parts : temp;

      if (isBullet) {
        return (
          <li key={idx} className="ml-4 list-disc text-sm py-0.5 leading-relaxed text-text-white/95">
            {displayContent}
          </li>
        );
      }
      if (isNumbered) {
        return (
          <li key={idx} className="ml-4 list-decimal text-sm py-0.5 leading-relaxed text-text-white/95">
            {displayContent}
          </li>
        );
      }
      return (
        <p key={idx} className="text-sm min-h-[1.2em] leading-relaxed text-text-white/95">
          {displayContent}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[340px] sm:w-[380px] h-[500px] rounded-2xl glass-card flex flex-col overflow-hidden shadow-2xl border border-border-glass mb-4 animate-[modalIn_0.3s_cubic-bezier(0.16,1,0.3,1)]">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-crimson to-primary-crimson/80 px-4 py-4 flex justify-between items-center border-b border-border-glass">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-black/30 flex items-center justify-center border border-accent-gold/40">
                <Bot className="w-5 h-5 text-accent-gold animate-pulse" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-text-white">Nexora AI Guide</h4>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                  <span className="text-[10px] text-accent-gold/80 font-medium uppercase tracking-wide">Assistant Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={toggleOpen}
              className="text-text-muted hover:text-text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-black/45 scrollbar-thin">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2.5 max-w-[85%] ${
                  msg.role === "user" ? "self-end flex-row-reverse" : "self-start"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs border ${
                    msg.role === "user"
                      ? "bg-accent-gold border-accent-gold text-bg-darker"
                      : "bg-primary-crimson border-border-glass text-text-white"
                  }`}
                >
                  {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`rounded-2xl px-4 py-2.5 text-sm ${
                    msg.role === "user"
                      ? "bg-primary-crimson text-text-white rounded-tr-none border border-border-glass"
                      : "bg-bg-dark border border-border-glass/40 text-text-white rounded-tl-none shadow-md"
                  }`}
                >
                  {formatMessage(msg.content)}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-2.5 max-w-[80%] self-start">
                <div className="w-7 h-7 rounded-full bg-primary-crimson border border-border-glass flex items-center justify-center text-xs text-text-white">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="rounded-2xl px-4 py-3 bg-bg-dark border border-border-glass/40 text-text-muted rounded-tl-none flex items-center gap-1 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-bounce delay-150" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-gold animate-bounce delay-300" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          <div className="px-4 py-2.5 bg-bg-darker border-t border-border-glass/30 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            {SUGGESTED_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-[11px] bg-border-glass text-text-muted hover:text-accent-gold border border-border-glass/40 px-3 py-1 rounded-full transition-all cursor-pointer font-medium hover:bg-accent-gold/10"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Footer Input */}
          <div className="p-3 bg-bg-darker border-t border-border-glass/40 flex gap-2 items-center">
            <input
              ref={inputRef}
              type="text"
              placeholder="Ask anything about our agency..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 bg-bg-dark border border-border-glass rounded-lg px-3 py-2 text-sm text-text-white focus:outline-none focus:border-accent-gold transition-colors"
            />
            <button
              onClick={() => handleSend(inputValue)}
              className="w-9 h-9 rounded-lg bg-primary-crimson hover:bg-accent-gold text-text-white hover:text-bg-darker flex items-center justify-center transition-all cursor-pointer shadow-md"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={toggleOpen}
        className={`w-14 h-14 rounded-full flex items-center justify-center relative cursor-pointer group shadow-2xl transition-all duration-300 ${
          isOpen
            ? "bg-bg-dark text-accent-gold border border-accent-gold/40 rotate-90"
            : "bg-gradient-to-r from-primary-crimson to-primary-crimson/80 text-text-white hover:scale-110 hover:shadow-accent-gold/10 hover:border hover:border-accent-gold"
        }`}
        aria-label="Toggle AI Chatbot"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && unread && (
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-accent-gold border-2 border-bg-dark rounded-full animate-bounce" />
        )}
      </button>
    </div>
  );
}
