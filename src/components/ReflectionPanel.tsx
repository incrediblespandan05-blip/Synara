import React from 'react';
import { Sparkles, TrendingUp, MessageCircleHeart } from 'lucide-react';
import { ReflectionInsight } from '../types/companion';

interface ReflectionPanelProps {
  insights: ReflectionInsight[];
  totalMessages: number;
  onExplorePrompt: (prompt: string) => void;
}

export const ReflectionPanel: React.FC<ReflectionPanelProps> = ({
  insights,
  totalMessages,
  onExplorePrompt,
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          className="card"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.96), rgba(255,245,226,0.75) 55%, rgba(230,223,244,0.75))',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={22} color="var(--accent-primary)" />
            <h2 style={{ margin: 0, fontSize: '1.28rem' }}>
              Personal Reflection & Progress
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
            No mandatory mood check-ins or scores—just gentle patterns noticed from what
            you’ve shared, helping you understand your recurring thoughts and recognize
            your own quiet progress.
          </p>
        </div>

        {insights.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 32 }}>
            <MessageCircleHeart
              size={32}
              color="var(--accent-primary)"
              style={{ marginBottom: 10 }}
            />
            <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
              Your reflection space grows naturally as you talk
            </div>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.9rem',
                maxWidth: 460,
                margin: '8px auto 0',
              }}
            >
              You’ve shared {totalMessages} message{totalMessages === 1 ? '' : 's'} so
              far. Whenever recurring themes or moments of growth appear, Synara will
              gently gather them here for you.
            </p>
          </div>
        ) : (
          <div className="grid-2">
            {insights.map((insight) => (
              <div
                key={insight.id}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span className="tone-pill">{insight.tone}</span>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      Noticed {insight.occurrences}x
                    </span>
                  </div>

                  <h3 style={{ margin: '10px 0 6px', fontSize: '1.04rem' }}>
                    {insight.theme}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.88rem',
                      lineHeight: 1.55,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {insight.observation}
                  </p>

                  <div
                    style={{
                      marginTop: 12,
                      padding: '10px 12px',
                      borderRadius: 12,
                      background: 'var(--orb-cream)',
                      border: '1px solid rgba(247, 207, 148, 0.55)',
                      fontSize: '0.84rem',
                      lineHeight: 1.5,
                      display: 'flex',
                      gap: 8,
                    }}
                  >
                    <TrendingUp
                      size={16}
                      color="var(--accent-hover)"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <span>
                      <strong>Your progress:</strong> {insight.progressNote}
                    </span>
                  </div>
                </div>

                <button
                  className="pill-btn"
                  onClick={() => onExplorePrompt(insight.gentlePrompt)}
                  style={{ justifyContent: 'center' }}
                >
                  Reflect on: "{insight.gentlePrompt.slice(0, 46)}..."
                </button>
              </div>
            ))}
          </div>
        )}
    </div>
  );
};
