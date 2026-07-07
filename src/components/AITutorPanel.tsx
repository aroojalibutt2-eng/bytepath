/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, Lightbulb, Sparkles, ChevronRight } from "lucide-react";
const API_URL = import.meta.env.VITE_API_URL;

interface Message {
  sender: "user" | "bot";
  text: string;
}

interface AITutorPanelProps {
  lessonTitle?: string;
  quizHint?: string;
  embedded?: boolean;
}

export default function AITutorPanel({ lessonTitle, quizHint, embedded = false }: AITutorPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync Welcome Message whenever the active lesson changes dynamically
  useEffect(() => {
    setMessages([
      {
        sender: "bot",
        text: `Hi there! I'm ByteBot, your personal AI programming mentor. I see you're active on ${
          lessonTitle ? `"${lessonTitle}"` : "your coding path"
        }. Ask me any question, or request a quick lesson review!`
      }
    ]);
  }, [lessonTitle]);

  // Handle smooth automatic anchoring scroll shifts
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // FIXED: Replaced local mock data check with an async live backend API request endpoint pipeline
  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isTyping) return;

    // User ka message screen par show karne ke liye array mein push kiya
    const updatedMessages = [...messages, { sender: "user" as const, text }];
    setMessages(updatedMessages);
    setInputText("");
    setIsTyping(true);

    try {
      // Backend api ko hit kar rahe hain
      const response = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          lessonTitle: lessonTitle || "Python Basics"
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with AI Server");
      }

      const data = await response.json();
      
      // Gemini ka response screen par render kar rahe hain
      setMessages((prev) => [
        ...prev, 
        { sender: "bot" as const, text: data.reply }
      ]);
    } catch (error) {
      console.error("AI Panel Error:", error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot" as const, text: "🚨 Oop, ByteBot connection setup fail ho gaya. Apne backend server checking run karein!" }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const triggerHint = () => {
    if (isTyping) return;
    setMessages((prev) => [
      ...prev,
      {
        sender: "bot",
        text: `💡 AI Suggestion: ${quizHint || "Remember that variable names must start with a letter or underscore, and are fully case-sensitive."}`
      }
    ]);
  };

  const suggestions = [
    "Explain variable rules simply",
    "What are common Python data types?",
    "Why are variables case-sensitive?"
  ];

  return (
    <div className="flex flex-col h-full bg-surface-container/60 backdrop-blur-xl border-l border-outline-variant overflow-hidden">
      {/* AI Bot Title Bar */}
      <div className="p-3.5 flex items-center justify-between border-b border-outline-variant shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/30">
              <Bot className="h-4.5 w-4.5 text-primary" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-secondary rounded-full border-2 border-background"></div>
          </div>
          <div className="text-left">
            <p className="font-headline font-bold text-xs text-primary uppercase tracking-wider leading-tight">ByteBot</p>
            <p className="text-[9px] text-secondary font-mono uppercase font-bold tracking-tight">Online • AI Tutor</p>
          </div>
        </div>
        <Sparkles className="h-4 w-4 text-primary animate-pulse-glow" />
      </div>

      {/* Message Feed Viewport Container */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-surface-container-low/30">
        {/* Tutor Insight Banner */}
        <div className="bg-surface-container-high border border-outline-variant p-3 rounded-xl border-l-4 border-l-primary text-[11px] leading-relaxed text-left text-on-surface shrink-0">
          <span className="font-bold text-primary">ByteBot Tip:</span> Want to practice coding? Type a concept or check the suggested questions below!
        </div>

        {/* Render Message Queue */}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[88%] p-3 rounded-xl text-xs leading-relaxed text-left whitespace-pre-wrap ${
                msg.sender === "user"
                  ? "bg-primary text-on-primary rounded-tr-none shadow-[0_4px_12px_rgba(6,182,212,0.15)]"
                  : "bg-surface-container border border-outline-variant text-on-surface rounded-tl-none"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Dynamic Interactive Stream Typing Indicator State */}
        {isTyping && (
          <div className="flex flex-col items-start">
            <div className="bg-surface-container border border-outline-variant p-3 rounded-xl rounded-tl-none flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-primary/70 rounded-full animate-bounce duration-300 [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-primary/70 rounded-full animate-bounce duration-300 [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-primary/70 rounded-full animate-bounce duration-300"></span>
            </div>
          </div>
        )}
        
        {/* Suggested Queries Checklist Panel */}
        {messages.length <= 1 && !isTyping && (
          <div className="pt-1.5">
            <p className="text-[9px] text-outline text-left font-mono uppercase font-bold tracking-wider mb-2">
              Suggested for you
            </p>
            <div className="space-y-1.5">
              {suggestions.map((sug, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSendMessage(sug)}
                  className="w-full text-left bg-surface-container-low hover:bg-surface-container-high border border-outline-variant p-2 rounded-lg text-xs text-on-surface-variant hover:text-primary transition-all flex items-center justify-between group cursor-pointer"
                >
                  <span className="truncate pr-2">{sug}</span>
                  <ChevronRight className="h-3 w-3 text-outline group-hover:translate-x-0.5 transition-transform shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form Action Deck */}
      <div className="p-3 border-t border-outline-variant shrink-0 bg-background/50">
        {quizHint && (
          <button
            type="button"
            onClick={triggerHint}
            disabled={isTyping}
            className="w-full mb-2 py-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            Ask AI for a Hint
          </button>
        )}
        
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
          className="bg-surface-container-high rounded-full px-3.5 py-1 flex items-center gap-2 border border-outline-variant focus-within:border-primary transition-colors"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isTyping}
            placeholder={isTyping ? "ByteBot is typing..." : "Ask ByteBot..."}
            className="bg-transparent border-0 ring-0 focus:ring-0 text-xs flex-1 text-on-surface placeholder:text-outline-variant py-1.5 outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="text-primary hover:scale-110 active:scale-90 transition-transform cursor-pointer disabled:opacity-35 disabled:scale-100"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}