import { useState } from 'react';
import { CARD, AMBER, CYAN } from '../../constants.js';

export default function ImpulseForm({ onAdd }) {
  const [form, setForm] = useState({ title: '', amount: '' });

  const submit = () => {
    if (!form.title.trim()) return;
    onAdd({ title: form.title.trim(), amount: Number(form.amount) || 0 });
    setForm({ title: '', amount: '' });
  };

  return (
    <div
      style={{
        background: CARD,
        border: '1px solid rgba(245,158,11,0.12)',
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: '0 0 40px rgba(245,158,11,0.04)',
      }}
      className="scan-card"
    >
      <div
        style={{
          background: '#080a14',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          borderBottom: '1px solid rgba(245,158,11,0.08)',
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          {['#ff5f57', '#ffbd2e', '#28c840'].map((c, i) => (
            <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.8 }} />
          ))}
        </div>
        <span
          style={{
            flex: 1,
            textAlign: 'center',
            color: '#334155',
            fontSize: '0.68rem',
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: '2px',
          }}
        >
          IMPULSE_VAULT v1.0
        </span>
      </div>

      <div style={{ padding: '16px 20px' }}>
        <div style={{ marginBottom: 14 }}>
          <h3 style={{ color: AMBER, fontWeight: 700, fontSize: '0.9rem', marginBottom: 6, fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.5px' }}>
            IMPULSE LOCKDOWN PROTOCOL
          </h3>
          <p style={{ color: '#334155', fontSize: '0.78rem', lineHeight: 1.6, fontFamily: "'JetBrains Mono', monospace" }}>
            // lock what you <em style={{ color: '#475569' }}>want</em> but don't need<br />
            // wait 24h · still want it? only then, buy it
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px', gap: 10, marginBottom: 12 }}>
          <div>
            <label style={{ display: 'block', color: CYAN, fontSize: '0.6rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 6, fontFamily: "'JetBrains Mono', monospace" }}>
              &gt; ITEM
            </label>
            <input
              style={{
                width: '100%',
                background: 'rgba(0,245,255,0.03)',
                border: '1px solid rgba(0,245,255,0.1)',
                borderRadius: 6,
                padding: '9px 12px',
                color: '#e2e8f0',
                fontSize: '0.875rem',
                fontFamily: "'JetBrains Mono', monospace",
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'rgba(0,245,255,0.4)'; }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(0,245,255,0.1)'; }}
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder="What do you 'need'?"
            />
          </div>
          <div>
            <label style={{ display: 'block', color: AMBER, fontSize: '0.6rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 6, fontFamily: "'JetBrains Mono', monospace" }}>
              &gt; COST ₹
            </label>
            <input
              type="number"
              min="0"
              style={{
                width: '100%',
                background: 'rgba(245,158,11,0.04)',
                border: '1px solid rgba(245,158,11,0.12)',
                borderRadius: 6,
                padding: '9px 12px',
                color: AMBER,
                fontSize: '0.875rem',
                fontFamily: "'JetBrains Mono', monospace",
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'rgba(245,158,11,0.4)'; }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(245,158,11,0.12)'; }}
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              placeholder="0"
            />
          </div>
        </div>

        <button
          onClick={submit}
          style={{
            width: '100%',
            background: 'transparent',
            border: `1px solid ${AMBER}66`,
            borderRadius: 6,
            padding: '12px',
            fontSize: '0.82rem',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: AMBER,
            transition: 'all .2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(245,158,11,0.1)';
            e.currentTarget.style.boxShadow = '0 0 20px rgba(245,158,11,0.15)';
            e.currentTarget.style.borderColor = AMBER;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.borderColor = `${AMBER}66`;
          }}
        >
          [ LOCK IN VAULT ]
        </button>
      </div>
    </div>
  );
}
