import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  X,
  AlertCircle,
} from 'lucide-react';
import { askGauravAssistant } from '../../services/api';
import type { ChatMessage } from '../../types/portfolio';

const SUGGESTED_QUESTIONS = [
  "What are Gaurav's strongest projects?",
  'Tell me about his AI development experience.',
  'What is NoteVault?',
  'Explain Farm2Value.',
  'What technologies does he use?',
  'What are his hackathon achievements?',
  'Does he have Android development experience?',
  'How can I contact him?',
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm Gaurav's AI portfolio assistant. I can help you explore his projects, technical skills, achievements and development journey.",
  suggestedFollowUps: SUGGESTED_QUESTIONS.slice(0, 4),
  timestamp: new Date().toISOString(),
};

export function AskGauravAI() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    setInput('');
    setLastFailedQuestion(null);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: question,
      timestamp: new Date().toISOString(),
    };

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome' && !m.error)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await askGauravAssistant(question, historyForApi);
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.answer,
        sources: response.sources,
        suggestedFollowUps: response.suggested_follow_ups,
        mode: response.mode,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setLastFailedQuestion(question);
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content:
          err instanceof Error
            ? `${err.message} Make sure the FastAPI backend is running on port 8000 (or configure VITE_API_BASE_URL).`
            : 'Unable to reach the AI assistant backend right now.',
        error: true,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void sendQuestion(input);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        aria-expanded={open}
        aria-controls="ask-gaurav-ai-panel"
        aria-label={open ? 'Close Ask Gaurav AI assistant' : 'Open Ask Gaurav AI assistant'}
        className="fixed bottom-4 right-4 z-50 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#00171F] bg-[#00171F] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] shadow-xl shadow-slate-900/20 transition-colors hover:bg-[#06242E] sm:bottom-5 sm:right-5 sm:min-h-[52px] sm:gap-2.5 sm:px-5 sm:py-3 sm:text-sm"
      >
        {open ? (
          <>
            <X className="h-4 w-4 text-[#FFC107]" aria-hidden="true" />
            <span>Close</span>
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4 text-[#FFC107]" aria-hidden="true" />
            <span className="tracking-wide">Ask Gaurav AI</span>
          </>
        )}
      </motion.button>

      {/* Chat Drawer */}
      <AnimatePresence>
        {open ? (
          <motion.section
            id="ask-gaurav-ai-panel"
            role="dialog"
            aria-label="Ask Gaurav AI Recruiter Assistant"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-[4.75rem] right-4 z-50 flex h-[min(76dvh,620px)] w-[calc(100vw-2rem)] max-w-[420px] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-2xl shadow-slate-900/10 sm:bottom-20 sm:right-5 sm:h-[min(78vh,620px)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#FFFBF0] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FFC107]/60 bg-[#FFFFFF] text-[#B45309]">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#00171F]">Ask Gaurav AI</h2>
                  <p className="text-[11px] text-[#B45309]">
                    Grounded in verified portfolio knowledge
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#5E6472] transition-colors hover:text-[#00171F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? 'bg-[#FFC107] text-[#00171F]'
                          : msg.error
                          ? 'border border-[#FCA5A5]/70 bg-[#FEF2F2]/40 text-[#B91C1C]'
                          : 'border border-[#E2E8F0] bg-[#FFFBF0] text-[#00171F]'
                      }`}
                    >
                      {msg.error ? (
                        <div className="mb-1 flex items-center gap-1.5 text-xs font-medium">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Connection issue</span>
                        </div>
                      ) : null}
                      {msg.content}
                    </div>

                    {/* Sources */}
                    {msg.sources && msg.sources.length > 0 ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.sources.map((src) =>
                          src.route ? (
                            <Link
                              key={`${msg.id}-${src.title}`}
                              to={src.route}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 text-[11px] text-[#B45309] transition-colors hover:border-[#FFC107] hover:text-[#00171F]"
                            >
                              <span>{src.title}</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          ) : (
                            <span
                              key={`${msg.id}-${src.title}`}
                              className="rounded-full border border-[#E2E8F0] bg-[#FFFBF0] px-2.5 py-1 text-[11px] text-[#5E6472]"
                            >
                              {src.title}
                            </span>
                          )
                        )}
                      </div>
                    ) : null}

                    {/* Mode indicator */}
                    {msg.mode ? (
                      <span className="mt-1.5 text-[10px] text-[#5E6472]/70">
                        {msg.mode === 'llm'
                          ? 'Generated via server-side LLM + verified KB'
                          : 'Answered via verified retrieval fallback'}
                      </span>
                    ) : null}

                    {/* Follow-up suggestions */}
                    {msg.suggestedFollowUps && msg.suggestedFollowUps.length > 0 && !loading ? (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {msg.suggestedFollowUps.map((q) => (
                          <button
                            key={`${msg.id}-${q}`}
                            type="button"
                            onClick={() => void sendQuestion(q)}
                            className="rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-left text-[11px] text-[#5E6472] transition-colors hover:border-[#FFC107] hover:text-[#00171F]"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                );
              })}

              {loading ? (
                <div className="flex items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-[#FFFBF0] px-4 py-3 text-xs text-[#B45309] w-fit">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Searching verified portfolio knowledge…</span>
                </div>
              ) : null}

              {lastFailedQuestion && !loading ? (
                <button
                  type="button"
                  onClick={() => void sendQuestion(lastFailedQuestion)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-1.5 text-xs text-[#00171F] hover:border-[#FFC107]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                  <span>Retry last question</span>
                </button>
              ) : null}

              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendQuestion(input);
              }}
              className="border-t border-[#E2E8F0] bg-[#FFFBF0] p-3"
            >
              <div className="flex items-end gap-2">
                <label htmlFor="ask-gaurav-input" className="sr-only-safe">
                  Ask a question about Gaurav Mali
                </label>
                <textarea
                  ref={inputRef}
                  id="ask-gaurav-input"
                  rows={1}
                  maxLength={500}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about projects, skills, achievements…"
                  className="max-h-24 min-h-[44px] flex-1 resize-none rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 text-base text-[#00171F] placeholder-[#5E6472]/60 focus:border-[#FFC107] focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send question"
                  className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl bg-[#FFC107] text-[#00171F] transition-colors hover:bg-[#E5AD06] disabled:opacity-45"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-[#5E6472]/70">
                Answers never fabricate credentials. Unverified facts are stated explicitly.
              </p>
            </form>
          </motion.section>
        ) : null}
      </AnimatePresence>
    </>
  );
}
