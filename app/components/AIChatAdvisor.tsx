"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, AlertCircle, MessageSquare, HelpCircle, ArrowRight, CornerDownLeft } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

// Module-level sequence counter & builder to satisfy React compiler purity requirements
let globalMessageIndex = 0;
function createMessageObject(role: "user" | "model", content: string): Message {
  globalMessageIndex += 1;
  return {
    id: `${role}-msg-${globalMessageIndex}`,
    role,
    content,
    timestamp: new Date(),
  };
}

export default function AIChatAdvisor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-msg",
      role: "model",
      content: "Namaskar! (ನಮಸ್ಕಾರ!) Welcome to the Raita Mitra Social Trust AI Advisor. I am Sahaaya, here to assist you regarding sustainable agriculture, women's self-help groups (SHG), AI/digital skill training for rural youth, and our legal & donation programs. How can I guide you today? (ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?)",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionPrompts = [
    {
      label: "Farming Guidance",
      kannada: "ಕೃಷಿ ಸಲಹೆ",
      prompt: "Can you provide some beginner sustainable farming advice and soil health tips for a marginal farmer in Hubballi?",
    },
    {
      label: "Women's SHG Help",
      kannada: "ಸ್ವಸಹಾಯ ಗುಂಪು",
      prompt: "How can women in rural areas form a Self-Help Group (SHG) and start earning?",
    },
    {
      label: "AI & Digital Skills",
      kannada: "ಕಂಪ್ಯೂಟರ್ ತರಬೇತಿ",
      prompt: "What digital and AI technology skill programs does Raita Mitra Social Trust offer for rural youth?",
    },
    {
      label: "Tax Deductions (80G)",
      kannada: "80G ತೆರಿಗೆ ವಿನಾಯಿತಿ",
      prompt: "Is my donation to Raita Mitra Social Trust eligible for tax deduction? What is the 80G registration detail?",
    }
  ];

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (rawPrompt?: string) => {
    const textToSend = rawPrompt || inputValue.trim();
    if (!textToSend) return;

    if (!rawPrompt) {
      setInputValue("");
    }
    setErrorText(null);

    const userMessage = createMessageObject("user", textToSend);

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      // Map current state to clean format expected by route
      const apiMessages = [...messages, userMessage].map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const res = await fetch("/api/gemini/advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!res.ok) {
        throw new Error("Sahaaya is currently resting. Please check your active Gemini API credentials under Settings > Secrets!");
      }

      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const modelMessage = createMessageObject("model", data.text);

      setMessages((prev) => [...prev, modelMessage]);
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "An unexpected issue occurred while calling the AI Advisor. Please verify that your GEMINI_API_KEY is configured.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-advisor-panel" className="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden flex flex-col h-[650px] relative">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-green-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white/10 p-2.5 rounded-xl border border-white/10">
            <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-lg tracking-tight flex items-center">
              Sahaaya <span className="ml-2 text-xs py-0.5 px-1.5 bg-emerald-600 border border-emerald-500 rounded-full font-medium text-emerald-100 uppercase tracking-widest text-[9px]">Agri-Edu AI</span>
            </h3>
            <p className="text-emerald-100/80 text-xs">Raita Mitra Trust Multilingual Interactive Advisor</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-emerald-900/30 px-3 py-1.5 rounded-lg border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
          <span className="text-emerald-200 text-xs font-mono font-medium">ENG / ಕನ್ನಡ</span>
        </div>
      </div>

      {/* Message Log */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-5 py-3.5 shadow-sm text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-emerald-800 text-white rounded-br-none"
                    : "bg-white border border-slate-100 text-slate-800 rounded-bl-none font-sans"
                }`}
              >
                {/* Visual Role Indicator */}
                {msg.role === "model" && (
                  <div className="flex items-center space-x-1 text-emerald-700 text-xs font-semibold mb-1 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Sahaaya AI Advisor</span>
                  </div>
                )}

                {/* Markdown text replacement helper for clean UI formatting */}
                <div className="whitespace-pre-line text-sm">
                  {msg.content}
                </div>

                <div
                  className={`text-[9px] mt-1.5 flex items-center ${
                    msg.role === "user" ? "text-emerald-200/70 justify-end" : "text-gray-400 justify-start"
                  }`}
                >
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-none px-5 py-4 shadow-sm max-w-[80%] flex items-center space-x-3">
              <div className="flex space-x-1.5 items-center">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce delay-100"></span>
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce delay-200"></span>
              </div>
              <span className="text-xs text-gray-500 italic font-medium">Sahaaya is thinking...</span>
            </div>
          </div>
        )}

        {errorText && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-800 text-xs flex items-start space-x-2.5 max-w-lg mx-auto shadow-sm"
          >
            <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Gemini Service Advisor Status</p>
              <p className="mt-1 leading-normal text-rose-600">{errorText}</p>
              <p className="mt-2 text-[10px] text-rose-500 font-mono">
                Note: Configure GEMINI_API_KEY in the Secrets menu of the AI Studio UI to enable real responses.
              </p>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Prompts Row (Visible on clean chats or as helpers) */}
      <div className="px-6 py-3 border-t border-slate-100 bg-white flex flex-wrap gap-2">
        <span className="text-xs font-semibold text-slate-500 flex items-center w-full mb-1">
          <HelpCircle className="w-3.5 h-3.5 text-emerald-600 mr-1" /> Choose a question or type below:
        </span>
        {suggestionPrompts.map((item, idx) => (
          <button
            key={idx}
            disabled={loading}
            onClick={() => handleSendMessage(item.prompt)}
            className="text-xs px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100/75 text-emerald-800 rounded-lg font-medium transition flex items-center space-x-1 border border-emerald-100 cursor-pointer disabled:opacity-50"
          >
            <span>{item.label}</span>
            <span className="text-[10px] text-emerald-600/70 border-l border-emerald-200 pl-1.5 font-sans">
              {item.kannada}
            </span>
            <ArrowRight className="w-3 h-3 text-emerald-700 ml-1 opacity-60" />
          </button>
        ))}
      </div>

      {/* Message Input controls */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="px-6 py-4 bg-white border-t border-slate-100 flex items-center space-x-3"
      >
        <div className="relative flex-1">
          <input
            type="text"
            disabled={loading}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask Sahaaya about sustainable crops, women SHGs, local skills..."
            className="w-full pr-12 pl-4 py-3 bg-slate-50 border border-slate-200 hover:border-emerald-200 focus:border-emerald-600 rounded-xl text-sm text-slate-800 transition outline-none disabled:opacity-50"
          />
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center space-x-1.5 text-slate-300">
            <span className="text-[10px] font-mono bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-500 hidden sm:flex items-center">
              <CornerDownLeft className="w-2.5 h-2.5 mr-0.5" /> Enter
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !inputValue.trim()}
          className="bg-emerald-800 hover:bg-emerald-900 disabled:opacity-35 text-white p-3.5 rounded-xl transition shadow-md hover:shadow cursor-pointer flex items-center justify-center flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
