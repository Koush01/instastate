"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { processInstagramData, getChatResponse } from "../actions";
import {
  Send,
  Loader2,
  Sparkles,
  MessageCircle,
  ArrowLeft,
  CheckCircle,
  Activity,
  Zap,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import rehypeHighlight from "rehype-highlight";
import Link from "next/link";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [instagramId, setInstagramId] = useState("");
  const [processing, setProcessing] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleInstagramConnect = async () => {
    if (!instagramId) return;
    setProcessing(true);
    try {
      const result = await processInstagramData(instagramId);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `${result.message} You can now ask specific questions about your content!`,
        },
      ]);
      setIsConnected(true);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, there was an error processing your Instagram data.",
        },
      ]);
      setErrorMessage("Failed to process Instagram data. Please try again.");
      setTimeout(() => setErrorMessage(""), 5000);
    }
    setProcessing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await getChatResponse(userMessage);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: response.response },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered an error processing your request.",
        },
      ]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-pink-500/30">
      {/* Header */}
      <div className="border-b border-zinc-800/80 backdrop-blur-2xl bg-zinc-950/70 sticky top-0 z-50 shadow-xl shadow-black/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-pink-500/20">
                  <Activity className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-black tracking-tight text-zinc-100">InstaState Intelligence</span>
              </div>
            </div>
            {isConnected && (
              <div className="flex items-center space-x-2 text-sm font-medium text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full border border-emerald-400/20">
                <CheckCircle className="w-4 h-4" />
                <span>Sync Active</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {!isConnected ? (
          // Instagram Connection UI
          <div className="max-w-2xl mx-auto mt-12">
            <div className="text-center mb-10 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-pink-500/20 blur-[60px] rounded-full pointer-events-none"></div>
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-pink-500/30 rotate-3">
                <Sparkles className="w-10 h-10 text-white -rotate-3" />
              </div>
              <h1 className="text-4xl font-black mb-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-400">
                Sync Your Grid
              </h1>
              <p className="text-zinc-400 text-lg font-light max-w-lg mx-auto">
                Connect your account to unlock predictive AI insights, engagement metrics, and deep behavioral analysis.
              </p>
            </div>

            <div className="bg-zinc-900/40 border border-zinc-800/80 backdrop-blur-xl rounded-[2rem] p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br from-yellow-500/5 to-purple-600/5 blur-3xl pointer-events-none"></div>
              
              {errorMessage && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl px-5 py-4 mb-8 flex items-center backdrop-blur-md">
                  <Activity className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span className="font-medium">{errorMessage}</span>
                </div>
              )}

              <div className="space-y-8 relative z-10">
                <div>
                  <label
                    htmlFor="instagram-handle"
                    className="block text-sm font-semibold text-zinc-300 mb-3 tracking-wide uppercase"
                  >
                    Instagram Target
                  </label>
                  <Input
                    id="instagram-handle"
                    placeholder="@username"
                    value={instagramId}
                    onChange={(e) => setInstagramId(e.target.value)}
                    className="bg-zinc-950/50 border-zinc-800 text-white placeholder:text-zinc-600 h-14 text-lg rounded-xl focus:ring-2 focus:ring-pink-500/50 focus:border-pink-500/50 transition-all"
                  />
                </div>

                <Button
                  onClick={handleInstagramConnect}
                  disabled={processing || !instagramId}
                  className="w-full bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 hover:opacity-90 text-white border-0 h-14 text-lg rounded-xl shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 hover:-translate-y-0.5 transition-all duration-300 font-bold"
                >
                  {processing ? (
                    <>
                      <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                      Authenticating & Syncing...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-3 h-5 w-5" />
                      Initialize Agent
                    </>
                  )}
                </Button>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-zinc-800/80"></div>
                  </div>
                  <div className="relative flex justify-center text-xs font-semibold uppercase tracking-widest">
                    <span className="bg-zinc-900 px-4 text-zinc-600 rounded-full">Developer Mode</span>
                  </div>
                </div>

                <Button
                  onClick={() => setIsConnected(true)}
                  variant="outline"
                  className="w-full border-zinc-800 bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-800 h-14 text-lg rounded-xl transition-all"
                >
                  Bypass Sync (Demo)
                </Button>
              </div>

              <div className="mt-10 p-6 bg-zinc-950/40 border border-zinc-800/50 rounded-2xl">
                <h3 className="font-semibold text-white mb-4 flex items-center">
                  <Activity className="w-4 h-4 mr-2 text-pink-400" />
                  InstaState AI Capabilities
                </h3>
                <ul className="text-sm text-zinc-400 space-y-3 font-light">
                  <li className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mr-3"></span> Viral trigger detection</li>
                  <li className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-pink-500 mr-3"></span> Active audience mapping</li>
                  <li className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3"></span> Content fatigue analysis</li>
                  <li className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mr-3"></span> Engagement velocity tracking</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          // Chat Interface
          <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-140px)]">
            {/* Sidebar */}
            <div className="hidden lg:flex lg:col-span-1 flex-col space-y-6">
              <div className="bg-zinc-900/30 border border-zinc-800/60 backdrop-blur-md rounded-2xl p-6 shadow-xl">
                <h3 className="font-bold text-white mb-5 flex items-center tracking-tight">
                  <Zap className="w-4 h-4 mr-2 text-yellow-500" />
                  Quick Queries
                </h3>
                <div className="space-y-3">
                  {[
                    "Analyze my last 5 reels",
                    "What format drives the highest engagement?",
                    "Predict my best posting time today",
                    "Generate a viral hashtag cluster",
                    "Audit my current strategy",
                  ].map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => setInput(suggestion)}
                      className="w-full text-left text-sm text-zinc-400 hover:text-white p-3 rounded-xl bg-zinc-950/50 border border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-800/80 transition-all duration-200"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-500/10 via-pink-500/10 to-purple-600/10 border border-pink-500/20 backdrop-blur-md rounded-2xl p-6 shadow-xl">
                <h3 className="font-bold text-white mb-3">Intelligence Active</h3>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  Your InstaState agent is actively monitoring historical data. Ask specific, analytical questions to generate the highest quality insights.
                </p>
              </div>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-3 bg-zinc-900/30 border border-zinc-800/60 backdrop-blur-xl rounded-3xl flex flex-col shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/5 to-transparent blur-3xl pointer-events-none"></div>
              
              {/* Messages */}
              <ScrollArea className="flex-1 p-6 z-10">
                <div className="space-y-8 max-w-3xl mx-auto">
                  {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full py-20 text-center">
                      <div className="w-20 h-20 mb-6 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-[2rem] flex items-center justify-center shadow-lg shadow-pink-500/20 rotate-3">
                        <MessageCircle className="w-10 h-10 text-white -rotate-3" />
                      </div>
                      <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-400 mb-3 tracking-tight">
                        Agent Initialized
                      </h3>
                      <p className="text-zinc-400 text-lg font-light max-w-md">
                        Your data is synced. Ask me anything about your grid, audience, or growth strategy.
                      </p>
                    </div>
                  )}

                  {messages.map((message, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        message.role === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      <div className={`flex items-start space-x-4 max-w-[85%] ${message.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                        {message.role === "assistant" && (
                          <div className="w-10 h-10 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-pink-500/20 mt-1">
                            <Sparkles className="w-5 h-5 text-white" />
                          </div>
                        )}
                        <div
                          className={`rounded-2xl px-6 py-4 shadow-xl ${
                            message.role === "user"
                              ? "bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 text-white rounded-tr-sm"
                              : "bg-zinc-800/80 backdrop-blur-md border border-zinc-700/50 text-zinc-100 rounded-tl-sm"
                          }`}
                        >
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[rehypeSanitize, rehypeHighlight]}
                            className="prose prose-invert prose-p:leading-relaxed prose-pre:bg-zinc-950 prose-pre:border prose-pre:border-zinc-800 max-w-none font-light"
                          >
                            {message.content}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="flex justify-start">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-pink-500/20 mt-1">
                          <Activity className="w-5 h-5 text-white animate-pulse" />
                        </div>
                        <div className="bg-zinc-800/80 backdrop-blur-md border border-zinc-700/50 rounded-2xl rounded-tl-sm px-6 py-4 shadow-xl">
                          <div className="flex items-center space-x-3">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce"></div>
                            </div>
                            <span className="text-zinc-400 font-medium text-sm">Processing data model...</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              {/* Input Form */}
              <div className="p-6 bg-zinc-900/50 border-t border-zinc-800/60 z-10 backdrop-blur-xl rounded-b-3xl">
                <form onSubmit={handleSubmit} className="flex gap-3 max-w-3xl mx-auto relative">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask your InstaState agent..."
                    className="flex-1 bg-zinc-950/80 border-zinc-800 text-white placeholder:text-zinc-500 h-14 px-6 rounded-2xl text-lg focus:ring-2 focus:ring-pink-500/30 focus:border-pink-500/50 shadow-inner"
                    disabled={loading}
                  />
                  <Button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="absolute right-1 top-1 bottom-1 bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-600 hover:opacity-90 text-white border-0 h-12 w-12 p-0 rounded-xl shadow-lg shadow-pink-500/20 transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Send className="w-5 h-5 ml-1" />
                    )}
                  </Button>
                </form>
                <div className="text-center mt-3">
                  <p className="text-[11px] font-medium text-zinc-500 uppercase tracking-widest">
                    InstaState Intelligence Model v1.0
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
