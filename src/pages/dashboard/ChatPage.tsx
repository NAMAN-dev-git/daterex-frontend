import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Sparkles,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Paperclip,
  History,
  ChevronRight,
  Bot,
  Info,
  Database,
} from 'lucide-react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Progress } from '@/components/ui/Progress';
import { useAuthStore } from '@/store/auth';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';
import { initialChat, suggestedPrompts, type ChatMessage } from '@/data/mock';

const historyItems = [
  { id: 'h_1', title: 'Q2 revenue analysis', when: 'Today', active: true },
  { id: 'h_2', title: 'Forecast Q3 revenue', when: 'Yesterday' },
  { id: 'h_3', title: 'Customer churn deep-dive', when: 'Aug 12' },
  { id: 'h_4', title: 'Marketing attribution', when: 'Aug 08' },
  { id: 'h_5', title: 'Regional expansion plan', when: 'Aug 03' },
];

export function ChatPage() {
  const user = useAuthStore((s) => s.user);
  const [messages, setMessages] = useState<ChatMessage[]>(initialChat);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  const lastAssistant = useMemo(
    () => [...messages].reverse().find((m) => m.role === 'assistant'),
    [messages],
  );

  const send = (text: string) => {
    if (!text.trim()) return;
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}`;
    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      role: 'user',
      content: text.trim(),
      time,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);
    setTimeout(() => {
      const reply: ChatMessage = {
        id: `m-${Date.now() + 1}`,
        role: 'assistant',
        content:
          'Based on the datasets loaded in this workspace, the trend supports that hypothesis. I ran a directional regression across the past 6 quarters and see a stable +11.8% CAGR, driven mainly by enterprise expansion. Would you like me to model an intervention scenario?',
        confidence: 91,
        sources: [
          { name: 'Sales_2025_Q2.csv', type: 'Dataset' },
          { name: 'CRM_snapshot.csv', type: 'Dataset' },
        ],
        time,
      };
      setMessages((prev) => [...prev, reply]);
      setThinking(false);
    }, 1300);
  };

  return (
    <div className="mx-auto flex max-w-content flex-col gap-6" data-testid="chat-page">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Breadcrumb items={[{ label: 'Dashboard', href: ROUTES.dashboard }, { label: 'AI Chat' }]} />
          <h1 className="mt-3 text-page-title font-semibold tracking-tight text-ink">
            Ask your data anything.
          </h1>
          <p className="mt-2 max-w-xl text-body text-ink-muted">
            Grounded in your live datasets. Every answer is cited and comes with a confidence score.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" leftIcon={<History className="h-4 w-4" />}>
            History
          </Button>
          <Button leftIcon={<Sparkles className="h-4 w-4" />}>New chat</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)_minmax(0,280px)]">
        {/* Chat history */}
        <aside className="hidden lg:block">
          <div className="rounded-2xl border border-border bg-white p-3">
            <div className="mb-2 px-2 text-caption font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Chat history
            </div>
            <ul className="flex flex-col gap-0.5">
              {historyItems.map((h) => (
                <li key={h.id}>
                  <button
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-md px-2 py-2 text-small transition-colors',
                      h.active ? 'bg-ink text-white' : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                    )}
                  >
                    <span className="truncate text-left">{h.title}</span>
                    <span
                      className={cn(
                        'shrink-0 text-caption',
                        h.active ? 'text-white/70' : 'text-ink-faint',
                      )}
                    >
                      {h.when}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Conversation */}
        <div className="flex min-h-[560px] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-white">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="text-small font-semibold text-ink">Daterex AI · v2.1</div>
                <div className="text-caption text-ink-muted">Q2 revenue analysis</div>
              </div>
            </div>
            <Badge tone="brand" dot>
              Live datasets
            </Badge>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 space-y-6 overflow-y-auto p-6"
            data-testid="chat-thread"
          >
            {messages.map((m) => (m.role === 'user' ? (
              <UserBubble key={m.id} message={m} name={user?.fullName ?? 'You'} />
            ) : (
              <AssistantBubble key={m.id} message={m} />
            )))}
            {thinking && <ThinkingBubble />}
          </div>

          {/* Suggested prompts */}
          {messages.length <= 4 && (
            <div className="border-t border-border bg-surface-muted p-3">
              <div className="mb-2 px-2 text-caption font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Try a prompt
              </div>
              <div className="flex flex-wrap gap-2 p-1">
                {suggestedPrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => send(p)}
                    className="rounded-pill border border-border bg-white px-3 py-1.5 text-small font-medium text-ink transition-colors hover:border-ink/30 hover:bg-white/80"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Composer */}
          <form
            className="border-t border-border p-4"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            data-testid="chat-composer"
          >
            <div className="flex items-end gap-3 rounded-2xl border border-border bg-white p-2 focus-within:border-ink/40 focus-within:shadow-focus">
              <button
                type="button"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-ink-muted hover:bg-surface-muted hover:text-ink"
                aria-label="Attach dataset"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder="Ask about your dataset, e.g. 'What drove Q2 revenue growth?'"
                rows={1}
                className="min-h-9 flex-1 resize-none bg-transparent text-body text-ink placeholder:text-ink-faint focus:outline-none"
                data-testid="chat-input"
              />
              <Button
                type="submit"
                size="sm"
                rightIcon={<Send className="h-3.5 w-3.5" />}
                disabled={!input.trim()}
                data-testid="chat-send-btn"
              >
                Send
              </Button>
            </div>
            <div className="mt-2 flex items-center justify-between text-caption text-ink-muted">
              <span>
                Grounded in <span className="font-semibold text-ink">Sales_2025_Q2.csv</span> +
                2 more
              </span>
              <span>Shift+Enter for newline</span>
            </div>
          </form>
        </div>

        {/* Metadata panel */}
        <aside className="hidden lg:block">
          <Card>
            <CardHeader>
              <CardTitle>Answer metadata</CardTitle>
              <CardDescription>Provenance, confidence & sources.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div>
                <div className="mb-1 flex items-center justify-between text-caption text-ink-muted">
                  <span>Confidence</span>
                  <span className="font-semibold text-ink">
                    {lastAssistant?.confidence ?? 0}%
                  </span>
                </div>
                <Progress value={lastAssistant?.confidence ?? 0} tone="success" size="sm" />
              </div>
              <div>
                <div className="mb-2 text-caption font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Sources
                </div>
                <ul className="flex flex-col gap-2">
                  {(lastAssistant?.sources ?? []).map((s) => (
                    <li
                      key={s.name}
                      className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2"
                    >
                      <Database className="h-3.5 w-3.5 text-brand-600" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-small font-semibold text-ink">{s.name}</div>
                        <div className="text-caption text-ink-muted">{s.type}</div>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border bg-surface-muted p-3 text-caption text-ink-muted">
                <div className="inline-flex items-center gap-1.5 text-ink">
                  <Info className="h-3.5 w-3.5" /> Model v2.1
                </div>
                <p className="mt-1">
                  Answers are generated by Daterex&rsquo;s reasoning engine and cross-checked against
                  the datasets shown above.
                </p>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function UserBubble({ message, name }: { message: ChatMessage; name: string }) {
  return (
    <div className="flex items-start justify-end gap-3">
      <div className="max-w-[75%]">
        <div className="rounded-3xl rounded-tr-md bg-ink px-4 py-3 text-body text-white shadow-elevated">
          {message.content}
        </div>
        <div className="mt-1 text-right text-caption text-ink-muted">{message.time}</div>
      </div>
      <Avatar name={name} size="sm" />
    </div>
  );
}

function AssistantBubble({ message }: { message: ChatMessage }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="flex items-start gap-3"
    >
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-white">
        <Bot className="h-4 w-4" />
      </div>
      <div className="max-w-[75%]">
        <div className="rounded-3xl rounded-tl-md border border-border bg-white px-4 py-3 text-body text-ink shadow-card">
          {message.content}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-caption text-ink-muted">
          <span>{message.time}</span>
          {message.confidence !== undefined && (
            <>
              <span>·</span>
              <span className="inline-flex items-center gap-1 rounded-pill bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                Confidence {message.confidence}%
              </span>
            </>
          )}
          {message.sources && message.sources.length > 0 && (
            <>
              <span>·</span>
              <span>{message.sources.length} sources</span>
            </>
          )}
          <button
            aria-label="Copy message"
            className="ml-auto inline-flex items-center gap-1 rounded-md px-1.5 py-1 hover:bg-surface-muted hover:text-ink"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            aria-label="Rate response as helpful"
            className="rounded-md p-1 hover:bg-surface-muted hover:text-ink"
          >
            <ThumbsUp className="h-3.5 w-3.5" />
          </button>
          <button
            aria-label="Rate response as unhelpful"
            className="rounded-md p-1 hover:bg-surface-muted hover:text-ink"
          >
            <ThumbsDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ThinkingBubble() {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-white">
        <Bot className="h-4 w-4" />
      </div>
      <div className="rounded-3xl rounded-tl-md border border-border bg-white px-5 py-4 shadow-card">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-2 w-2 rounded-full bg-ink"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.12 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
