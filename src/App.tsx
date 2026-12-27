import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AudioLines,
  Check,
  Menu,
  MessageCircle,
  Mic,
  MicOff,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Plus,
  Send,
  Settings,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import {
  analyzeConversationIntelligence,
  generateConversationTitle,
} from './engines/conversationIntelligence';
import {
  extractMemoryCandidate,
  retrieveRelevantMemories,
} from './engines/memoryEngine';
import { generateReflectionInsights } from './engines/reflectionEngine';
import { generatePersonalizedResponse } from './engines/responseEngine';
import { evaluateSafety } from './engines/safetyEngine';
import {
  getVoiceProfile,
  speakText,
  SpeechRecognitionHandle,
  startListening,
  stopSpeaking,
} from './engines/voiceEngine';
import { GlowingOrb } from './components/GlowingOrb';
import { SettingsPanel } from './components/SettingsPanel';
import {
  ConversationThread,
  LLMSettings,
  MemoryCategory,
  MemoryItem,
  Message,
} from './types/companion';

type ActiveTab = 'chat' | 'settings';

const STORAGE_KEYS = {
  threads: 'synara_threads_v1',
  memories: 'synara_memories_v1',
  settings: 'synara_settings_v1',
};

const DEFAULT_SETTINGS: LLMSettings = {
  provider: 'local',
  apiKey: '',
  model: '',
  autoSpeakReplies: false,
  selectedVoiceId: 'f-clara',
  autoApproveMemories: false,
  showEngineTrace: false,
};

const STARTER_PROMPTS = [
  "I'd love to talk through something on my mind.",
  'I had a good moment today and want to share it.',
  'Give me something thoughtful to reflect on today.',
  'Just looking for a calm, easy conversation.',
];

interface WelcomeGreeting {
  title: string;
  subtitle: string;
}

const WELCOME_HEADLINES = [
  "HEYYY! Look who's making today a little more interesting!",
  "A new moment, a fresh start, and endless possibilities. Let's gooo!",
  "Well, hello, sunshine! Someone just made this place brighter!",
  "Guess what? You're here, and that's already a pretty great start!",
  "Hey, hey, HEYYY! What's happening in that wonderfully busy mind of yours?",
  "Sending 100% good vibes and unlimited virtual confetti! 🎊",
  "What's the vibe today?",
  "Your thoughts, my attention. Let's go!",
  "Got a moment? Let's make it a good one!",
  "Ready when you are!",
];

function getTimeAwareGreeting(): WelcomeGreeting {
  const hour = new Date().getHours();

  let lastIdx = -1;
  try {
    lastIdx = Number(sessionStorage.getItem('synara_last_greeting_idx') ?? '-1');
  } catch {
    lastIdx = -1;
  }

  let idx = Math.floor(Math.random() * WELCOME_HEADLINES.length);
  if (WELCOME_HEADLINES.length > 1 && idx === lastIdx) {
    idx = (idx + 1 + Math.floor(Math.random() * (WELCOME_HEADLINES.length - 1))) % WELCOME_HEADLINES.length;
  }
  try {
    sessionStorage.setItem('synara_last_greeting_idx', String(idx));
  } catch {
    // ignore
  }

  const title = WELCOME_HEADLINES[idx];

  let subtitle =
    'A calm, thoughtful space for open conversation—whether you’re sorting through a busy day, exploring a new idea, or simply looking for genuine company.';
  if (hour >= 5 && hour < 12) {
    subtitle =
      'Good morning! Whether you’re organizing your thoughts or just easing into the day, I’m here whenever you want to talk.';
  } else if (hour >= 12 && hour < 17) {
    subtitle =
      'Good afternoon! Take a breather, share a highlight, or talk through whatever is on your mind today.';
  } else if (hour >= 17 && hour < 21) {
    subtitle =
      'Good evening! Unwind, reflect on how your day went, or dive into whatever feels worth talking about.';
  } else {
    subtitle =
      'Quiet night? Take your time—this is a peaceful space for late-night thoughts and easy conversation.';
  }

  return { title, subtitle };
}

function createEmptyThread(): ConversationThread {
  const now = new Date().toISOString();
  return {
    id: `thread_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    title: 'New conversation',
    createdAt: now,
    updatedAt: now,
    messages: [],
  };
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [threads, setThreads] = useState<ConversationThread[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.threads);
      if (raw) {
        const parsed = JSON.parse(raw) as ConversationThread[];
        if (parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [createEmptyThread()];
  });

  const [activeThreadId, setActiveThreadId] = useState<string>(() => threads[0].id);
  const [editingThreadId, setEditingThreadId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  const [memories, setMemories] = useState<MemoryItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.memories);
      return raw ? (JSON.parse(raw) as MemoryItem[]) : [];
    } catch {
      return [];
    }
  });

  const [settings, setSettings] = useState<LLMSettings>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.settings);
      return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [draft, setDraft] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceBannerMsg, setVoiceBannerMsg] = useState<string | null>(null);
  const [typingMessageId, setTypingMessageId] = useState<string | null>(null);
  const [typedTokens, setTypedTokens] = useState<string[]>([]);
  const [typedCount, setTypedCount] = useState(0);
  const [namingThreadId, setNamingThreadId] = useState<string | null>(null);
  const [deleteCandidateThread, setDeleteCandidateThread] =
    useState<ConversationThread | null>(null);
  const [deletingThreadId, setDeletingThreadId] = useState<string | null>(null);
  const [startingPrompt, setStartingPrompt] = useState<string | null>(null);
  const [welcomeGreeting, setWelcomeGreeting] = useState<WelcomeGreeting>(() =>
    getTimeAwareGreeting()
  );

  const recognitionRef = useRef<SpeechRecognitionHandle | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);
  const titleTimerRef = useRef<number | null>(null);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeThreadId) ?? threads[0],
    [threads, activeThreadId]
  );

  const allMessages = useMemo(
    () => threads.flatMap((t) => t.messages),
    [threads]
  );

  const reflectionInsights = useMemo(
    () => generateReflectionInsights(allMessages, memories),
    [allMessages, memories]
  );

  const activeVoice = useMemo(
    () => getVoiceProfile(settings.selectedVoiceId),
    [settings.selectedVoiceId]
  );

  const hasText = draft.trim().length > 0;
  const isWelcomeScreen = activeThread.messages.length === 0;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.threads, JSON.stringify(threads));
    } catch {
      // ignore
    }
  }, [threads]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.memories, JSON.stringify(memories));
    } catch {
      // ignore
    }
  }, [memories]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  useEffect(() => {
    if (!isWelcomeScreen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeThread.messages.length, isThinking, typedCount, isWelcomeScreen]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
      if (titleTimerRef.current !== null) {
        window.clearInterval(titleTimerRef.current);
      }
    };
  }, []);

  const animateThreadTitle = (threadId: string, finalTitle: string) => {
    if (titleTimerRef.current !== null) {
      window.clearInterval(titleTimerRef.current);
    }

    let charIndex = 0;
    setNamingThreadId(threadId);

    titleTimerRef.current = window.setInterval(() => {
      charIndex += 1;
      const partial = finalTitle.slice(0, charIndex);

      setThreads((prev) =>
        prev.map((t) => (t.id === threadId ? { ...t, title: partial } : t))
      );

      if (charIndex >= finalTitle.length) {
        if (titleTimerRef.current !== null) {
          window.clearInterval(titleTimerRef.current);
          titleTimerRef.current = null;
        }
        setNamingThreadId(null);
      }
    }, 72);
  };

  const startTypewriter = (messageId: string, fullText: string) => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
    }

    const tokens = fullText.match(/\S+\s*/g) ?? [fullText];
    let index = 0;

    setTypingMessageId(messageId);
    setTypedTokens(tokens);
    setTypedCount(0);

    const step = () => {
      if (index >= tokens.length) {
        setTypingMessageId(null);
        typingTimerRef.current = null;
        return;
      }

      const token = tokens[index];
      index += 1;
      setTypedCount(index);

      const trimmed = token.trimEnd();
      const endsSentence = /[.!?]$/.test(trimmed);
      const endsClause = /[,;:—]$/.test(trimmed);
      const hasNewline = token.includes('\n');

      const delay = hasNewline
        ? 230
        : endsSentence
        ? 195
        : endsClause
        ? 115
        : 52;

      typingTimerRef.current = window.setTimeout(step, delay);
    };

    typingTimerRef.current = window.setTimeout(step, 80);
  };

  const handleUpdateSettings = (next: Partial<LLMSettings>) => {
    setSettings((prev) => ({ ...prev, ...next }));
  };

  const handleNewThread = () => {
    const fresh = createEmptyThread();
    setThreads((prev) => [fresh, ...prev]);
    setActiveThreadId(fresh.id);
    setWelcomeGreeting(getTimeAwareGreeting());
    setActiveTab('chat');
    setSidebarOpen(false);
  };

  const handleStartRename = (thread: ConversationThread) => {
    setEditingThreadId(thread.id);
    setEditingTitle(thread.title);
  };

  const handleCommitRename = () => {
    if (!editingThreadId) return;
    const trimmed = editingTitle.trim();
    if (trimmed) {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === editingThreadId
            ? { ...t, title: trimmed, updatedAt: new Date().toISOString() }
            : t
        )
      );
    }
    setEditingThreadId(null);
    setEditingTitle('');
  };

  const handleConfirmDeleteThread = () => {
    if (!deleteCandidateThread) return;
    const targetId = deleteCandidateThread.id;
    setDeleteCandidateThread(null);
    setDeletingThreadId(targetId);

    window.setTimeout(() => {
      setThreads((prev) => {
        const remaining = prev.filter((t) => t.id !== targetId);
        if (remaining.length === 0) {
          const fresh = createEmptyThread();
          setActiveThreadId(fresh.id);
          setWelcomeGreeting(getTimeAwareGreeting());
          return [fresh];
        }
        if (activeThreadId === targetId) {
          setActiveThreadId(remaining[0].id);
        }
        return remaining;
      });
      if (editingThreadId === targetId) {
        setEditingThreadId(null);
      }
      setDeletingThreadId(null);
    }, 280);
  };

  const handleStarterClick = (prompt: string) => {
    if (startingPrompt || isThinking) return;
    setStartingPrompt(prompt);
    window.setTimeout(() => {
      setStartingPrompt(null);
      sendMessage(prompt);
    }, 300);
  };

  const handleSaveMemory = (
    title: string,
    content: string,
    category: MemoryCategory,
    tags: string[] = []
  ) => {
    const now = new Date().toISOString();
    const item: MemoryItem = {
      id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title,
      content,
      category,
      approved: true,
      active: true,
      tags,
      createdAt: now,
      updatedAt: now,
    };
    setMemories((prev) => [item, ...prev]);
  };

  const handleApproveCandidate = (messageId: string) => {
    const targetMsg = activeThread.messages.find((m) => m.id === messageId);
    const cand = targetMsg?.memoryCandidate;
    if (!cand || cand.saved) return;

    handleSaveMemory(cand.title, cand.content, cand.category, cand.tags);
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === messageId && m.memoryCandidate
                  ? { ...m, memoryCandidate: { ...m.memoryCandidate, saved: true } }
                  : m
              ),
            }
          : t
      )
    );
  };

  const handleDismissCandidate = (messageId: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              messages: t.messages.map((m) =>
                m.id === messageId && m.memoryCandidate
                  ? {
                      ...m,
                      memoryCandidate: { ...m.memoryCandidate, dismissed: true },
                    }
                  : m
              ),
            }
          : t
      )
    );
  };

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? draft).trim();
    if (!text || isThinking) return;

    if (!textOverride) setDraft('');
    setVoiceBannerMsg(null);

    const signal = analyzeConversationIntelligence(text, activeThread.messages);
    const candidate = extractMemoryCandidate(text, memories);
    if (candidate && settings.autoApproveMemories) {
      handleSaveMemory(
        candidate.title,
        candidate.content,
        candidate.category,
        candidate.tags
      );
      candidate.saved = true;
    }
    const relevantMemories = retrieveRelevantMemories(text, memories);
    const safety = evaluateSafety(text);

    const userMsg: Message = {
      id: `msg_u_${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
      signals: signal,
      memoryCandidate: candidate,
    };

    const updatedHistory = [...activeThread.messages, userMsg];
    const isFirstMessage = activeThread.messages.length === 0;
    const computedTitle = isFirstMessage
      ? generateConversationTitle(text, signal)
      : activeThread.title;

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              updatedAt: new Date().toISOString(),
              messages: updatedHistory,
            }
          : t
      )
    );

    if (isFirstMessage) {
      animateThreadTitle(activeThread.id, computedTitle);
    }

    setIsThinking(true);

    try {
      const { reply, trace } = await generatePersonalizedResponse({
        userText: text,
        history: updatedHistory,
        signal,
        memories: relevantMemories,
        safety,
        reflections: reflectionInsights,
        settings,
      });

      // Brief natural pause before Synara begins typing
      if (settings.provider === 'local') {
        await new Promise((resolve) => setTimeout(resolve, 260));
      }

      const assistantMsg: Message = {
        id: `msg_a_${Date.now()}`,
        role: 'assistant',
        content: reply,
        timestamp: new Date().toISOString(),
        safety,
        trace,
        voiceId: settings.selectedVoiceId,
      };

      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThread.id
            ? {
                ...t,
                updatedAt: new Date().toISOString(),
                messages: [...updatedHistory, assistantMsg],
              }
            : t
        )
      );

      setIsThinking(false);
      startTypewriter(assistantMsg.id, reply);

      if (settings.autoSpeakReplies) {
        speakText(
          reply,
          settings.selectedVoiceId,
          () => setIsSpeaking(true),
          () => setIsSpeaking(false)
        );
      }
    } catch {
      setIsThinking(false);
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    setVoiceBannerMsg(`Listening (${activeVoice.name})... speak freely`);
    setIsListening(true);
    recognitionRef.current = startListening(
      (transcript, isFinal) => {
        setDraft(transcript);
        if (isFinal && transcript.trim()) {
          setIsListening(false);
          sendMessage(transcript);
        }
      },
      (err) => {
        setVoiceBannerMsg(err);
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleSpeakMessage = (text: string) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    speakText(
      text,
      settings.selectedVoiceId,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Collapsible Sidebar — Conversations + Settings at bottom */}
      <aside
        className={`sidebar ${sidebarOpen ? 'open' : ''} ${
          sidebarCollapsed ? 'collapsed' : ''
        }`}
      >
        <div className="brand-header">
          <GlowingOrb size={38} speaking={isSpeaking} />
          <div>
            <div className="brand-title">Synara</div>
            <div className="brand-subtitle">Your AI Companion</div>
          </div>

          <button
            className="icon-btn soft desktop-only"
            onClick={() => setSidebarCollapsed(true)}
            style={{ marginLeft: 'auto', width: 32, height: 32 }}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose size={16} />
          </button>

          <button
            className="icon-btn soft mobile-only"
            onClick={() => setSidebarOpen(false)}
            style={{ marginLeft: 'auto', width: 32, height: 32 }}
            aria-label="Close menu"
          >
            <X size={16} />
          </button>
        </div>

        <button className="new-chat-btn" onClick={handleNewThread}>
          <Plus size={16} />
          New conversation
        </button>

        <div className="sidebar-threads">
          <span className="section-label">Conversations</span>
          {threads.map((t) => {
            const isActive = activeTab === 'chat' && t.id === activeThread.id;
            const isEditing = editingThreadId === t.id;

            return (
              <div
                key={t.id}
                className={`thread-item ${isActive ? 'active' : ''} ${
                  deletingThreadId === t.id ? 'deleting' : ''
                }`}
              >
                {isEditing ? (
                  <>
                    <input
                      className="thread-rename-input"
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCommitRename();
                        if (e.key === 'Escape') setEditingThreadId(null);
                      }}
                      autoFocus
                    />
                    <button
                      className="thread-action-btn"
                      onClick={handleCommitRename}
                      title="Save name"
                      aria-label="Save conversation name"
                    >
                      <Check size={14} />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="thread-select-btn"
                      onClick={() => {
                        setActiveThreadId(t.id);
                        setActiveTab('chat');
                        setSidebarOpen(false);
                      }}
                    >
                      <MessageCircle
                        size={14}
                        style={{ flexShrink: 0, opacity: 0.65 }}
                      />
                      <span
                        className={`thread-title-text ${
                          namingThreadId === t.id ? 'title-animating' : ''
                        }`}
                      >
                        {t.title}
                      </span>
                    </button>
                    <div className="thread-actions">
                      <button
                        className="thread-action-btn"
                        onClick={() => handleStartRename(t)}
                        title="Rename conversation"
                        aria-label="Rename conversation"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        className="thread-action-btn danger"
                        onClick={() => setDeleteCandidateThread(t)}
                        title="Delete conversation"
                        aria-label="Delete conversation"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        <div className="sidebar-footer">
          <button
            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('settings');
              setSidebarOpen(false);
            }}
          >
            <Settings size={18} />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-area">
        <header className="top-bar">
          <div className="top-bar-left">
            {sidebarCollapsed && (
              <button
                className="icon-btn soft desktop-only"
                onClick={() => setSidebarCollapsed(false)}
                title="Expand sidebar"
                aria-label="Expand sidebar"
                style={{ width: 36, height: 36 }}
              >
                <PanelLeftOpen size={17} />
              </button>
            )}

            <button
              className="icon-btn soft mobile-only"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              style={{ width: 36, height: 36 }}
            >
              <Menu size={17} />
            </button>

            <div style={{ minWidth: 0 }}>
              <div
                className={
                  activeTab === 'chat' && namingThreadId === activeThread.id
                    ? 'title-animating'
                    : ''
                }
                style={{
                  fontWeight: 500,
                  fontSize: '0.96rem',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  color: 'var(--text-secondary)',
                }}
              >
                {activeTab === 'chat' ? activeThread.title : 'Settings'}
              </div>
            </div>
          </div>
        </header>

        {activeTab === 'chat' && (
          <>
            <div
              className={`chat-scroll ${isWelcomeScreen ? 'welcome-mode' : ''}`}
            >
              <div className="chat-container">
                {isWelcomeScreen ? (
                  <div className={`welcome-hero ${startingPrompt ? 'exiting' : ''}`}>
                    <div className="anim-enter anim-d1">
                      <GlowingOrb size={78} speaking={isSpeaking} />
                    </div>
                    <h1 className="welcome-title anim-enter anim-d2">
                      {welcomeGreeting.title}
                    </h1>
                    <p className="welcome-copy anim-enter anim-d3">
                      {welcomeGreeting.subtitle}
                    </p>
                    <div className="starter-grid anim-enter anim-d4">
                      {STARTER_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          className={`starter-chip ${
                            startingPrompt === prompt ? 'selected' : ''
                          }`}
                          onClick={() => handleStarterClick(prompt)}
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  activeThread.messages.map((msg) => {
                    const isCurrentlyTyping =
                      msg.role === 'assistant' && msg.id === typingMessageId;
                    const completedPrefix = isCurrentlyTyping
                      ? typedTokens.slice(0, Math.max(0, typedCount - 1)).join('')
                      : msg.content;
                    const newestToken =
                      isCurrentlyTyping && typedCount > 0
                        ? typedTokens[typedCount - 1]
                        : '';

                    return (
                    <div key={msg.id} className={`msg-row ${msg.role}`}>
                      <div className="msg-bubble">
                        {completedPrefix}
                        {newestToken && (
                          <span key={typedCount} className="word-fade">
                            {newestToken}
                          </span>
                        )}
                        {isCurrentlyTyping && <span className="typing-cursor" />}
                      </div>

                      {msg.role === 'user' &&
                        msg.memoryCandidate &&
                        !msg.memoryCandidate.dismissed && (
                          <div className="memory-prompt-card">
                            <span>
                              <strong>Remember this?</strong>{' '}
                              {msg.memoryCandidate.title}
                            </span>
                            {msg.memoryCandidate.saved ? (
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 4,
                                  color: 'var(--accent-hover)',
                                  fontWeight: 600,
                                }}
                              >
                                <Check size={14} /> Saved
                              </span>
                            ) : (
                              <div style={{ display: 'flex', gap: 6 }}>
                                <button
                                  className="pill-btn active"
                                  style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                                  onClick={() => handleApproveCandidate(msg.id)}
                                >
                                  Remember
                                </button>
                                <button
                                  className="pill-btn"
                                  style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                                  onClick={() => handleDismissCandidate(msg.id)}
                                >
                                  Skip
                                </button>
                              </div>
                            )}
                          </div>
                        )}

                      {msg.role === 'assistant' && !isCurrentlyTyping && (
                        <div className="msg-meta">
                          <button
                            className="pill-btn"
                            style={{ padding: '3px 10px', fontSize: '0.74rem' }}
                            onClick={() => handleSpeakMessage(msg.content)}
                          >
                            <Volume2 size={12} />
                            {isSpeaking ? 'Stop' : `Listen (${activeVoice.name})`}
                          </button>
                        </div>
                      )}
                    </div>
                    );
                  })
                )}

                {isThinking && (
                  <div className="msg-row assistant">
                    <div className="msg-bubble" style={{ color: 'var(--text-muted)' }}>
                      Thinking...
                    </div>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>
            </div>

            <div className="composer-wrap anim-enter anim-d5">
              {voiceBannerMsg && (
                <div
                  style={{
                    maxWidth: 760,
                    margin: '0 auto 8px',
                    fontSize: '0.8rem',
                    color: 'var(--accent-hover)',
                    textAlign: 'center',
                  }}
                >
                  {voiceBannerMsg}
                </div>
              )}

              <div className="composer-box">
                <textarea
                  className="composer-input"
                  rows={1}
                  placeholder="Share whatever is on your mind..."
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                />

                {/* Right corner: Spoken replies toggle (AudioLines) + Morphing Voice <-> Send */}
                <button
                  className={`icon-btn ${
                    settings.autoSpeakReplies ? 'voice-active' : 'soft'
                  }`}
                  onClick={() => {
                    if (isSpeaking) stopSpeaking();
                    handleUpdateSettings({
                      autoSpeakReplies: !settings.autoSpeakReplies,
                    });
                  }}
                  title={
                    settings.autoSpeakReplies
                      ? 'Spoken replies on'
                      : 'Enable spoken replies'
                  }
                  aria-label="Toggle spoken replies"
                >
                  <AudioLines size={17} />
                </button>

                <button
                  className={`morph-action-btn ${
                    hasText
                      ? 'mode-send'
                      : isListening
                      ? 'mode-listening'
                      : 'mode-voice'
                  }`}
                  onClick={() => {
                    if (hasText) {
                      sendMessage();
                    } else {
                      toggleVoiceInput();
                    }
                  }}
                  disabled={isThinking}
                  aria-label={hasText ? 'Send message' : 'Speak'}
                  title={hasText ? 'Send message' : 'Speak instead of typing'}
                >
                  <span
                    className={`morph-icon ${
                      hasText ? 'hidden-voice' : 'visible'
                    }`}
                  >
                    {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                  </span>
                  <span
                    className={`morph-icon ${
                      hasText ? 'visible' : 'hidden-send'
                    }`}
                  >
                    <Send size={17} />
                  </span>
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'settings' && (
          <SettingsPanel
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            memories={memories}
            onAddMemory={(title, content, category) =>
              handleSaveMemory(title, content, category)
            }
            onToggleMemoryActive={(id) =>
              setMemories((prev) =>
                prev.map((m) =>
                  m.id === id
                    ? { ...m, active: !m.active, updatedAt: new Date().toISOString() }
                    : m
                )
              )
            }
            onApproveMemory={(id) =>
              setMemories((prev) =>
                prev.map((m) => (m.id === id ? { ...m, approved: true } : m))
              )
            }
            onDeleteMemory={(id) =>
              setMemories((prev) => prev.filter((m) => m.id !== id))
            }
            insights={reflectionInsights}
            totalUserMessages={allMessages.filter((m) => m.role === 'user').length}
            onExplorePrompt={(prompt) => {
              setActiveTab('chat');
              setDraft(prompt);
            }}
            onStartVoiceChat={() => {
              handleUpdateSettings({ autoSpeakReplies: true });
              setActiveTab('chat');
            }}
          />
        )}
      </main>

      {/* Premium Delete Confirmation Modal */}
      {deleteCandidateThread && (
        <div
          className="modal-backdrop"
          onClick={() => setDeleteCandidateThread(null)}
        >
          <div
            className="modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
          >
            <h3
              id="delete-modal-title"
              style={{ margin: 0, fontSize: '1.12rem', fontWeight: 500 }}
            >
              Delete conversation?
            </h3>
            <p
              style={{
                margin: '10px 0 0',
                fontSize: '0.89rem',
                lineHeight: 1.6,
                color: 'var(--text-secondary)',
              }}
            >
              “{deleteCandidateThread.title}” will be permanently removed from
              this device.
            </p>
            <div className="modal-actions">
              <button
                className="pill-btn"
                onClick={() => setDeleteCandidateThread(null)}
              >
                Cancel
              </button>
              <button
                className="btn-danger"
                onClick={handleConfirmDeleteThread}
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
