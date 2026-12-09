import type { FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, getToolName, isToolUIPart } from 'ai';
import {
  Bot,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Wrench,
  X,
} from 'lucide-react';
import type { PortfolioAgentUIMessage } from '../lib/portfolio-agent';

const CHAT_TRANSPORT = new DefaultChatTransport({
  api: '/api/chat',
});

const STARTER_PROMPTS = [
  "Summarize Premkumar's skills",
  'Explain Smart Resource Optimizer',
  'Show education & certificates',
  'How can recruiters contact him?',
];

const TOOL_LABELS: Record<string, string> = {
  getCandidateSummary: 'Checked profile summary',
  getProjects: 'Looked up projects',
  getSkills: 'Reviewed technical skills',
  getEducationAndCertificates: 'Checked education & certificates',
};

export function PortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const { messages, sendMessage, status, stop, error, regenerate } =
    useChat<PortfolioAgentUIMessage>({
      transport: CHAT_TRANSPORT,
    });

  const isBusy = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isOpen, messages, status]);

  const submitPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    sendMessage({ text: trimmed });
    setInput('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitPrompt(input);
  };

  return (
    <div className="assistant-root">
      {isOpen ? (
        <section
          id="portfolio-assistant-dialog"
          role="dialog"
          aria-label="Premkumar S AI Portfolio Assistant"
          className="glass-card assistant-panel"
        >
          <header className="assistant-header">
            <div className="assistant-title-group">
              <span className="assistant-avatar" aria-hidden="true">
                <Bot size={18} />
              </span>
              <div>
                <h2 className="assistant-title">Portfolio AI Assistant</h2>
                <p className="assistant-subtitle">
                  Ask about projects, skills &amp; education
                </p>
              </div>
            </div>

            <button
              type="button"
              className="assistant-icon-btn"
              aria-label="Close AI assistant"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="assistant-messages" aria-live="polite">
            {messages.length === 0 ? (
              <div className="assistant-empty">
                <div className="assistant-empty-badge">
                  <Sparkles size={14} aria-hidden="true" />
                  <span>Powered by Vercel AI SDK</span>
                </div>
                <p className="assistant-empty-text">
                  Hi! I can answer recruiter questions about Premkumar S&apos;s Java &amp;
                  Full Stack projects, technical skills, education, and certificates.
                </p>

                <div className="assistant-prompts">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="assistant-prompt-chip"
                      onClick={() => submitPrompt(prompt)}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => {
                const isUser = message.role === 'user';
                return (
                  <div
                    key={message.id}
                    className={`assistant-msg ${isUser ? 'is-user' : 'is-assistant'}`}
                  >
                    <div className="assistant-msg-role">
                      {isUser ? 'You' : 'AI Assistant'}
                    </div>
                    <div className="assistant-msg-bubble">
                      {message.parts.map((part, index) => {
                        if (part.type === 'text') {
                          return (
                            <p key={index} className="assistant-msg-text">
                              {part.text}
                            </p>
                          );
                        }

                        if (isToolUIPart(part)) {
                          const toolName = getToolName(part);
                          const label = TOOL_LABELS[toolName] ?? `Used ${toolName}`;
                          return (
                            <div key={index} className="assistant-tool-pill">
                              <Wrench size={12} aria-hidden="true" />
                              <span>{label}</span>
                            </div>
                          );
                        }

                        return null;
                      })}
                    </div>
                  </div>
                );
              })
            )}

            {isBusy ? (
              <div className="assistant-status-bar">
                <span className="assistant-thinking">Thinking...</span>
                <button
                  type="button"
                  className="assistant-mini-btn"
                  onClick={() => stop()}
                >
                  <Square size={12} aria-hidden="true" />
                  <span>Stop</span>
                </button>
              </div>
            ) : null}

            {error ? (
              <div className="assistant-error" role="alert">
                <p>
                  Unable to reach <code>/api/chat</code>. Deploy on Vercel (with AI
                  Gateway / OIDC) or run locally with <code>vercel dev</code>.
                </p>
                <button
                  type="button"
                  className="assistant-mini-btn"
                  onClick={() => regenerate()}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>Retry</span>
                </button>
              </div>
            ) : null}

            <div ref={messagesEndRef} />
          </div>

          <form className="assistant-form" onSubmit={handleSubmit}>
            <label htmlFor="assistant-input" className="sr-only">
              Ask a question about Premkumar S
            </label>
            <input
              ref={inputRef}
              id="assistant-input"
              type="text"
              className="assistant-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about Java, projects, MCA..."
              disabled={isBusy}
            />
            <button
              type="submit"
              className="assistant-send-btn"
              disabled={isBusy || !input.trim()}
              aria-label="Send message"
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        className="assistant-launcher"
        aria-expanded={isOpen}
        aria-controls="portfolio-assistant-dialog"
        aria-label={isOpen ? 'Close AI portfolio assistant' : 'Open AI portfolio assistant'}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {isOpen ? (
          <X size={20} aria-hidden="true" />
        ) : (
          <>
            <MessageSquare size={19} aria-hidden="true" />
            <span>Ask AI</span>
          </>
        )}
      </button>
    </div>
  );
}
