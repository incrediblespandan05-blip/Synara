import React, { useState } from 'react';
import { Brain, Check, Pause, Play, Plus, Trash2 } from 'lucide-react';
import { MemoryCategory, MemoryItem } from '../types/companion';

interface MemoryPanelProps {
  memories: MemoryItem[];
  onAddMemory: (title: string, content: string, category: MemoryCategory) => void;
  onToggleActive: (id: string) => void;
  onApproveMemory: (id: string) => void;
  onDeleteMemory: (id: string) => void;
}

const CATEGORY_LABELS: Record<MemoryCategory, string> = {
  situation: 'Ongoing Situation',
  relationship: 'People & Relationships',
  feeling: 'Feelings & Triggers',
  goal: 'Goals & Upcoming',
  preference: 'Comforts & Interests',
};

export const MemoryPanel: React.FC<MemoryPanelProps> = ({
  memories,
  onAddMemory,
  onToggleActive,
  onApproveMemory,
  onDeleteMemory,
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<MemoryCategory>('situation');
  const [filter, setFilter] = useState<MemoryCategory | 'all'>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onAddMemory(title.trim(), content.trim(), category);
    setTitle('');
    setContent('');
  };

  const visible = memories.filter((m) =>
    filter === 'all' ? true : m.category === filter
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          className="card"
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.96), rgba(242,238,249,0.8))',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Brain size={22} color="var(--accent-primary)" />
            <h2 style={{ margin: 0, fontSize: '1.22rem' }}>
              Memories — Always Under Your Control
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
            Synara only remembers what you approve. You can pause, edit, or delete any
            memory at any time—keeping your context helpful and private.
          </p>
        </div>

        <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
            Add a memory or ongoing situation
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Short label (e.g., Lunchtime at school)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                flex: '1 1 220px',
                padding: '10px 14px',
                borderRadius: 12,
                border: '1px solid var(--border-soft)',
                fontFamily: 'inherit',
                fontSize: '0.9rem',
              }}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as MemoryCategory)}
              style={{
                padding: '10px 14px',
                borderRadius: 12,
                border: '1px solid var(--border-soft)',
                fontFamily: 'inherit',
                fontSize: '0.9rem',
                background: '#fff',
              }}
            >
              {(Object.keys(CATEGORY_LABELS) as MemoryCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>
          <textarea
            rows={2}
            placeholder="What would you like Synara to keep in mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{
              padding: '10px 14px',
              borderRadius: 12,
              border: '1px solid var(--border-soft)',
              fontFamily: 'inherit',
              fontSize: '0.9rem',
              resize: 'vertical',
            }}
          />
          <div>
            <button type="submit" className="pill-btn active">
              <Plus size={15} />
              Save Memory
            </button>
          </div>
        </form>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className={`pill-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({memories.length})
          </button>
          {(Object.keys(CATEGORY_LABELS) as MemoryCategory[]).map((cat) => (
            <button
              key={cat}
              className={`pill-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            No memories saved here yet. As you talk with Synara, it will gently offer to
            remember meaningful details only when you tap "Remember".
          </div>
        ) : (
          <div className="grid-2">
            {visible.map((mem) => (
              <div
                key={mem.id}
                className="card"
                style={{
                  opacity: mem.active ? 1 : 0.68,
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
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span className="tone-pill">{CATEGORY_LABELS[mem.category]}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {mem.active ? 'Active' : 'Paused'}
                    </span>
                  </div>
                  <div style={{ fontWeight: 700, marginTop: 8 }}>{mem.title}</div>
                  <p
                    style={{
                      margin: '6px 0 0',
                      fontSize: '0.88rem',
                      lineHeight: 1.5,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {mem.content}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {!mem.approved && (
                    <button
                      className="pill-btn active"
                      onClick={() => onApproveMemory(mem.id)}
                      style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                    >
                      <Check size={13} />
                      Approve
                    </button>
                  )}
                  <button
                    className="pill-btn"
                    onClick={() => onToggleActive(mem.id)}
                    style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                  >
                    {mem.active ? <Pause size={13} /> : <Play size={13} />}
                    {mem.active ? 'Pause' : 'Resume'}
                  </button>
                  <button
                    className="pill-btn"
                    onClick={() => onDeleteMemory(mem.id)}
                    style={{
                      fontSize: '0.78rem',
                      padding: '6px 12px',
                      color: '#a34465',
                    }}
                  >
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
    </div>
  );
};
