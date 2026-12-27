import React, { useState } from 'react';
import { Mic, Play, Square, Volume2, Check } from 'lucide-react';
import { VOICE_PROFILES, speakText, stopSpeaking } from '../engines/voiceEngine';
import { LLMSettings, VoiceProfile } from '../types/companion';
import { GlowingOrb } from './GlowingOrb';

interface VoiceStudioProps {
  selectedVoiceId: string;
  settings: LLMSettings;
  onSelectVoice: (voiceId: string) => void;
  onStartVoiceChat: () => void;
  onOpenVoiceSettings: () => void;
}

export const VoiceStudio: React.FC<VoiceStudioProps> = ({
  selectedVoiceId,
  settings,
  onSelectVoice,
  onStartVoiceChat,
  onOpenVoiceSettings,
}) => {
  const [filter, setFilter] = useState<'all' | 'female' | 'male'>('all');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const visibleVoices = VOICE_PROFILES.filter((v) =>
    filter === 'all' ? true : v.gender === filter
  );

  const selectedProfile =
    VOICE_PROFILES.find((v) => v.id === selectedVoiceId) ?? VOICE_PROFILES[0];

  const handlePreview = (voice: VoiceProfile) => {
    if (playingId === voice.id) {
      stopSpeaking();
      setPlayingId(null);
      return;
    }
    setPlayingId(voice.id);
    speakText(
      voice.sampleLine,
      voice.id,
      () => setPlayingId(voice.id),
      () => setPlayingId(null),
      settings
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          className="card"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.96), rgba(230,223,244,0.75) 55%, rgba(255,244,224,0.7))',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <GlowingOrb size={66} speaking={playingId !== null} />
            <div>
              <h2 style={{ margin: 0, fontSize: '1.3rem' }}>
                Voice Companions (16 Voices)
              </h2>
              <p
                style={{
                  margin: '4px 0 0',
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem',
                }}
              >
                8 female and 8 male friendly, calm voices. Active:{' '}
                <strong>{selectedProfile.name}</strong> ({selectedProfile.roleTitle})
              </p>
            </div>
          </div>

          <button
            className="pill-btn active"
            onClick={onStartVoiceChat}
            style={{ padding: '11px 18px', fontSize: '0.9rem' }}
          >
            <Mic size={16} />
            Talk with {selectedProfile.name}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(['all', 'female', 'male'] as const).map((tab) => (
              <button
                key={tab}
                className={`pill-btn ${filter === tab ? 'active' : ''}`}
                onClick={() => setFilter(tab)}
              >
                {tab === 'all'
                  ? 'All 16 Voices'
                  : tab === 'female'
                  ? '8 Female Voices'
                  : '8 Male Voices'}
              </button>
            ))}
          </div>

          <button
            className="pill-btn"
            onClick={onOpenVoiceSettings}
            style={{ fontSize: '0.78rem' }}
          >
            {settings.voiceProvider === 'browser'
              ? 'Upgrade to Neural AI Voices →'
              : `Neural Audio: ${settings.voiceProvider === 'openai' ? 'OpenAI' : 'ElevenLabs'}`}
          </button>
        </div>

        <div className="grid-2">
          {visibleVoices.map((voice) => {
            const isSelected = voice.id === selectedVoiceId;
            const isPlaying = playingId === voice.id;

            return (
              <div
                key={voice.id}
                className="card"
                style={{
                  borderColor: isSelected
                    ? 'var(--accent-primary)'
                    : 'var(--border-soft)',
                  background: isSelected
                    ? 'linear-gradient(155deg, #ffffff, var(--bg-lavender-mist))'
                    : '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                        {voice.name}
                      </div>
                      <div
                        style={{
                          fontSize: '0.8rem',
                          color: 'var(--accent-hover)',
                          fontWeight: 600,
                        }}
                      >
                        {voice.roleTitle}
                      </div>
                    </div>
                    <span className="tone-pill">
                      {voice.gender === 'female' ? 'Female' : 'Male'} · {voice.warmthTag}
                    </span>
                  </div>

                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: '0.86rem',
                      lineHeight: 1.5,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {voice.description}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    paddingTop: 6,
                  }}
                >
                  <button
                    className="pill-btn"
                    onClick={() => handlePreview(voice)}
                    style={{ fontSize: '0.8rem' }}
                  >
                    {isPlaying ? <Square size={13} /> : <Play size={13} />}
                    {isPlaying ? 'Stop' : 'Preview'}
                  </button>

                  <button
                    className={`pill-btn ${isSelected ? 'active' : ''}`}
                    onClick={() => onSelectVoice(voice.id)}
                    style={{ fontSize: '0.8rem' }}
                  >
                    {isSelected ? <Check size={14} /> : <Volume2 size={14} />}
                    {isSelected ? 'Selected' : 'Use Voice'}
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};
