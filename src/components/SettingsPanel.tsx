import React, { useState } from 'react';
import { Brain, Cpu, Sliders, Sparkles, Volume2 } from 'lucide-react';
import {
  LLMSettings,
  MemoryCategory,
  MemoryItem,
  ReflectionInsight,
} from '../types/companion';
import { MemoryPanel } from './MemoryPanel';
import { ReflectionPanel } from './ReflectionPanel';
import { VoiceStudio } from './VoiceStudio';

export type SettingsSubTab = 'preferences' | 'voices' | 'memories' | 'reflections';

interface SettingsPanelProps {
  settings: LLMSettings;
  onUpdateSettings: (next: Partial<LLMSettings>) => void;
  memories: MemoryItem[];
  onAddMemory: (title: string, content: string, category: MemoryCategory) => void;
  onToggleMemoryActive: (id: string) => void;
  onApproveMemory: (id: string) => void;
  onDeleteMemory: (id: string) => void;
  insights: ReflectionInsight[];
  totalUserMessages: number;
  onExplorePrompt: (prompt: string) => void;
  onStartVoiceChat: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onUpdateSettings,
  memories,
  onAddMemory,
  onToggleMemoryActive,
  onApproveMemory,
  onDeleteMemory,
  insights,
  totalUserMessages,
  onExplorePrompt,
  onStartVoiceChat,
}) => {
  const [subTab, setSubTab] = useState<SettingsSubTab>('voices');

  return (
    <div className="page-scroll">
      <div className="page-container">
        <div
          style={{
            display: 'flex',
            gap: 8,
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          <button
            className={`pill-btn ${subTab === 'voices' ? 'active' : ''}`}
            onClick={() => setSubTab('voices')}
          >
            <Volume2 size={15} />
            16 Voices
          </button>
          <button
            className={`pill-btn ${subTab === 'memories' ? 'active' : ''}`}
            onClick={() => setSubTab('memories')}
          >
            <Brain size={15} />
            Memories ({memories.length})
          </button>
          <button
            className={`pill-btn ${subTab === 'reflections' ? 'active' : ''}`}
            onClick={() => setSubTab('reflections')}
          >
            <Sparkles size={15} />
            Reflections ({insights.length})
          </button>
          <button
            className={`pill-btn ${subTab === 'preferences' ? 'active' : ''}`}
            onClick={() => setSubTab('preferences')}
          >
            <Sliders size={15} />
            Preferences
          </button>
        </div>

        {subTab === 'voices' && (
          <VoiceStudio
            selectedVoiceId={settings.selectedVoiceId}
            settings={settings}
            onSelectVoice={(voiceId) =>
              onUpdateSettings({ selectedVoiceId: voiceId })
            }
            onStartVoiceChat={onStartVoiceChat}
            onOpenVoiceSettings={() => setSubTab('preferences')}
          />
        )}

        {subTab === 'memories' && (
          <MemoryPanel
            memories={memories}
            onAddMemory={onAddMemory}
            onToggleActive={onToggleMemoryActive}
            onApproveMemory={onApproveMemory}
            onDeleteMemory={onDeleteMemory}
          />
        )}

        {subTab === 'reflections' && (
          <ReflectionPanel
            insights={insights}
            totalMessages={totalUserMessages}
            onExplorePrompt={onExplorePrompt}
          />
        )}

        {subTab === 'preferences' && (
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Cpu size={20} color="var(--accent-primary)" />
              <h2 style={{ margin: 0, fontSize: '1.22rem' }}>
                Synara Preferences
              </h2>
            </div>
            <p
              style={{
                margin: '8px 0 0',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                lineHeight: 1.55,
              }}
            >
              Personalize how Synara speaks, remembers, and responds. Everything
              stays private in your browser.
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                marginTop: 18,
              }}
            >
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={settings.autoSpeakReplies}
                  onChange={(e) =>
                    onUpdateSettings({ autoSpeakReplies: e.target.checked })
                  }
                />
                <span>Speak Synara’s replies aloud automatically</span>
              </label>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={settings.autoApproveMemories}
                  onChange={(e) =>
                    onUpdateSettings({ autoApproveMemories: e.target.checked })
                  }
                />
                <span>
                  Automatically save suggested memories (you can still pause or
                  delete anytime)
                </span>
              </label>

              <div
                style={{
                  borderTop: '1px solid var(--border-soft)',
                  paddingTop: 14,
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: 4 }}>
                  Neural Voice Engine
                </div>
                <div
                  style={{
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                    marginBottom: 10,
                  }}
                >
                  Use ElevenLabs or OpenAI Neural TTS for warm, lifelike male &
                  female voices on every phone and laptop.
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {(['browser', 'elevenlabs', 'openai'] as const).map((vp) => (
                    <button
                      key={vp}
                      className={`pill-btn ${
                        settings.voiceProvider === vp ? 'active' : ''
                      }`}
                      onClick={() => onUpdateSettings({ voiceProvider: vp })}
                    >
                      {vp === 'browser'
                        ? 'Device Default'
                        : vp === 'elevenlabs'
                        ? 'ElevenLabs Neural'
                        : 'OpenAI Neural'}
                    </button>
                  ))}
                </div>

                {settings.voiceProvider !== 'browser' && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      marginTop: 12,
                    }}
                  >
                    <input
                      type="password"
                      placeholder={
                        settings.voiceProvider === 'elevenlabs'
                          ? 'Paste your ElevenLabs API key'
                          : 'Paste your OpenAI API key (or leave blank if set below)'
                      }
                      value={settings.voiceApiKey}
                      onChange={(e) =>
                        onUpdateSettings({ voiceApiKey: e.target.value })
                      }
                      style={{
                        padding: '10px 14px',
                        borderRadius: 12,
                        border: '1px solid var(--border-soft)',
                        fontFamily: 'inherit',
                      }}
                    />
                  </div>
                )}
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--border-soft)',
                  paddingTop: 14,
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: 8 }}>
                  AI Connection
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {(['local', 'gemini', 'openai'] as const).map((prov) => (
                    <button
                      key={prov}
                      className={`pill-btn ${
                        settings.provider === prov ? 'active' : ''
                      }`}
                      onClick={() => onUpdateSettings({ provider: prov })}
                    >
                      {prov === 'local'
                        ? 'Built-in Companion'
                        : prov === 'gemini'
                        ? 'Google Gemini API'
                        : 'OpenAI API'}
                    </button>
                  ))}
                </div>

                {settings.provider !== 'local' && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                      marginTop: 12,
                    }}
                  >
                    <input
                      type="password"
                      placeholder={
                        settings.provider === 'gemini'
                          ? 'Paste your Gemini API key'
                          : 'Paste your OpenAI API key'
                      }
                      value={settings.apiKey}
                      onChange={(e) =>
                        onUpdateSettings({ apiKey: e.target.value })
                      }
                      style={{
                        padding: '10px 14px',
                        borderRadius: 12,
                        border: '1px solid var(--border-soft)',
                        fontFamily: 'inherit',
                      }}
                    />
                    <input
                      type="text"
                      placeholder={
                        settings.provider === 'gemini'
                          ? 'Model (default: gemini-2.0-flash)'
                          : 'Model (default: gpt-4o-mini)'
                      }
                      value={settings.model}
                      onChange={(e) =>
                        onUpdateSettings({ model: e.target.value })
                      }
                      style={{
                        padding: '10px 14px',
                        borderRadius: 12,
                        border: '1px solid var(--border-soft)',
                        fontFamily: 'inherit',
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
