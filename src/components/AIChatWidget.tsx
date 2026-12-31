"use client";
import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  Loader2,
  RotateCcw,
  Square,
  ArrowUpRight,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import ReactMarkdown from "react-markdown";

const questions = [
  "What are Muazam's core skills?",
  "Tell me about Magic Fill",
  "Summarize Muazam's experience",
  "How can I contact Muazam?",
];

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const {
    messages,
    status,
    sendMessage,
    error,
    regenerate,
    clearError,
    setMessages,
    stop,
  } = useChat();
  const busy = status === "submitted" || status === "streaming";
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, status, error]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const toggle = toggleRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key !== "Tab") return;
      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(
        "button:not([disabled]), input, a[href]",
      );
      if (!nodes?.length) return;
      const first = nodes[0],
        last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [isOpen]);

  const send = (text: string) => {
    if (!text.trim() || busy) return;
    clearError();
    void sendMessage({ text: text.trim() });
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="assistant-title"
              data-lenis-prevent
              initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
              className="assistant-panel fixed bottom-4 right-4 left-4 z-[90] flex h-[min(650px,calc(100dvh-32px))] flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[#101017] shadow-2xl sm:left-auto sm:bottom-24 sm:right-6 sm:w-[420px] sm:h-[min(640px,calc(100dvh-120px))]"
            >
              <header className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#61bafb]/30 to-[#b072ff]/30 text-[#b9b7ff]">
                  <Bot size={23} />
                </span>
                <div className="flex-1">
                  <h2
                    id="assistant-title"
                    className="text-sm font-medium text-white"
                  >
                    Portfolio assistant
                  </h2>
                  <p className="text-xs text-white/50">
                    Skills, projects & experience
                  </p>
                </div>
                <button
                  aria-label="Start new conversation"
                  title="New conversation"
                  disabled={busy}
                  onClick={() => {
                    setMessages([]);
                    clearError();
                    setInput("");
                    inputRef.current?.focus();
                  }}
                  className="chat-icon"
                >
                  <RotateCcw size={17} />
                </button>
                <button
                  aria-label="Close assistant"
                  onClick={() => setIsOpen(false)}
                  className="chat-icon"
                >
                  <X size={20} />
                </button>
              </header>
              <div
                ref={listRef}
                className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5"
                data-lenis-prevent
                role="log"
                aria-label="Conversation"
                aria-live="polite"
              >
                {messages.length === 0 && (
                  <div className="py-6">
                    <p className="text-xs uppercase tracking-[.2em] text-[#aab6ff]">
                      A little more about Muazam
                    </p>
                    <h3 className="mt-3 text-2xl font-medium leading-tight text-white">
                      What would you
                      <br />
                      like to know?
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">
                      Ask about my AI projects, technical skills, or experience.
                    </p>
                    <div className="mt-7 grid gap-2">
                      {questions.map((q) => (
                        <button
                          key={q}
                          onClick={() => send(q)}
                          disabled={busy}
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-xs text-white/80 transition hover:border-[#b072ff]/40 hover:bg-white/[0.07]"
                        >
                          {q}
                          <ArrowUpRight size={14} />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {messages.map((message) => {
                  const text = message.parts
                    .filter((part) => part.type === "text")
                    .map((part) => part.text)
                    .join("");
                  if (!text) return null;
                  return (
                    <div
                      key={message.id}
                      className={`chat-message ${message.role === "user" ? "chat-user" : "chat-assistant"}`}
                    >
                      <span className="mb-2 block text-[10px] uppercase tracking-widest text-white/45">
                        {message.role === "user" ? "You" : "Assistant"}
                      </span>
                      <ReactMarkdown>{text}</ReactMarkdown>
                    </div>
                  );
                })}
                {busy && (
                  <p
                    role="status"
                    className="flex items-center gap-2 text-xs text-white/60"
                  >
                    <Loader2 size={14} className="animate-spin" />
                    {status === "submitted" ? "Thinking…" : "Writing…"}
                  </p>
                )}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-300/20 bg-rose-300/5 p-4 text-xs leading-relaxed text-rose-100"
                  >
                    <p>
                      The assistant couldn’t finish that request. Try again
                      shortly, or{" "}
                      <a
                        className="underline"
                        href="mailto:muazamalisarwarofficial@gmail.com"
                      >
                        email Muazam
                      </a>
                      .
                    </p>
                    <button
                      disabled={busy}
                      onClick={() => {
                        clearError();
                        void regenerate();
                      }}
                      className="mt-3 font-medium underline underline-offset-4"
                    >
                      Retry response
                    </button>
                  </div>
                )}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="border-t border-white/10 p-4"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 p-2 focus-within:border-[#a998e6]/60">
                  <input
                    ref={inputRef}
                    aria-label="Message for portfolio assistant"
                    maxLength={4000}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Muazam…"
                    className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-white/35"
                  />
                  {busy ? (
                    <button
                      type="button"
                      aria-label="Stop response"
                      className="chat-send"
                      onClick={() => void stop()}
                    >
                      <Square size={15} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      aria-label="Send message"
                      disabled={!input.trim()}
                      className="chat-send"
                    >
                      <Send size={17} />
                    </button>
                  )}
                </div>
                <p className="mt-2 text-center text-[10px] text-white/40">
                  AI responses may be imperfect. Verify details with my CV.
                </p>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <motion.button
        ref={toggleRef}
        aria-label="Open portfolio assistant"
        aria-expanded={isOpen}
        whileHover={reduced ? {} : { scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-gradient-to-br from-[#61bafb] to-[#a77be9] text-white shadow-[0_8px_30px_rgba(130,110,220,0.35)] sm:right-8"
      >
        <MessageCircle size={25} />
      </motion.button>
    </>
  );
}
