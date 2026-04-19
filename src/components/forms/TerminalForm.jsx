import { useState } from 'react';
import { CARD, CATS, EMOJI, CYAN, AMBER, todayStr } from '../../constants.js';

const FieldLine = ({ label, children }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '6px 0',
      borderBottom: '1px solid rgba(0,245,255,0.05)',
      animation: 'terminalAppear 0.3s ease',
    }}
  >
    <span
      style={{
        color: CYAN,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.82rem',
        fontWeight: 700,
        flexShrink: 0,
        minWidth: 10,
      }}
    >
      &gt;
    </span>
    <span
      style={{
        color: '#334155',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '0.68rem',
        fontWeight: 700,
        letterSpacing: '1.5px',
        textTransform: 'uppercase',
        flexShrink: 0,
        minWidth: 90,
      }}
    >
      {label}:
    </span>
    {children}
  </div>
);

const terminalInput = {
  flex: 1,
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid rgba(0,245,255,0.15)',
  color: '#e2e8f0',
  padding: '6px 4px',
  fontSize: '0.875rem',
  fontFamily: "'JetBrains Mono', monospace",
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  boxSizing: 'border-box',
};

export default function TerminalForm({ onAdd }) {
  const [form, setForm] = useState({ date: todayStr(), amount: '', title: '', category: 'Food' });
  const [submitting, setSubmitting] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!form.amount || !form.title || !form.date) return;
    setSubmitting(true);
    await onAdd({ ...form, amount: Number(form.amount) });
    setForm({ date: todayStr(), amount: '', title: '', category: 'Food' });
    setTimeout(() => setSubmitting(false), 400);
  };

  const handleFocus = (e) => {
    e.target.style.borderBottomColor = CYAN;
    e.target.style.boxShadow = `0 2px 0 0 ${CYAN}44`;
  };
  const handleBlur = (e) => {
    e.target.style.borderBottomColor = 'rgba(0,245,255,0.15)';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div
      style={{
        background: CARD,
        border: '1px solid rgba(0,245,255,0.1)',
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: '0 0 40px rgba(0,245,255,0.04)',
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
          borderBottom: '1px solid rgba(0,245,255,0.08)',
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
          EXPENSE_TERMINAL v2.0
        </span>
      </div>

      <div style={{ padding: '16px 20px' }}>
        <FieldLine label="DATE">
          <input
            type="date"
            style={{ ...terminalInput }}
            value={form.date}
            onChange={(e) => set('date', e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </FieldLine>

        <FieldLine label="AMOUNT ₹">
          <input
            type="number"
            min="0"
            style={{ ...terminalInput }}
            value={form.amount}
            onChange={(e) => set('amount', e.target.value)}
            placeholder="0"
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </FieldLine>

        <FieldLine label="TITLE">
          <input
            style={{ ...terminalInput }}
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="e.g. Swiggy order"
            onFocus={handleFocus}
            onBlur={handleBlur}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
          />
        </FieldLine>

        <FieldLine label="CATEGORY">
          <select
            style={{
              ...terminalInput,
              cursor: 'pointer',
              appearance: 'none',
              paddingRight: 20,
            }}
            value={form.category}
            onChange={(e) => set('category', e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
          >
            {CATS.map((c) => (
              <option key={c} value={c} style={{ background: '#0a0c16' }}>
                {EMOJI[c]} {c}
              </option>
            ))}
          </select>
        </FieldLine>

        <button
          onClick={submit}
          style={{
            width: '100%',
            marginTop: 16,
            background: submitting ? 'rgba(0,255,135,0.15)' : 'transparent',
            border: `1px solid ${submitting ? '#00ff87' : CYAN}`,
            borderRadius: 6,
            padding: '12px',
            fontSize: '0.82rem',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: submitting ? '#00ff87' : CYAN,
            transition: 'all .2s',
            boxShadow: submitting ? '0 0 20px rgba(0,255,135,0.2)' : '0 0 12px rgba(0,245,255,0.08)',
          }}
          onMouseEnter={(e) => {
            if (!submitting) {
              e.currentTarget.style.background = 'rgba(0,245,255,0.08)';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0,245,255,0.15)';
            }
          }}
          onMouseLeave={(e) => {
            if (!submitting) {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.boxShadow = '0 0 12px rgba(0,245,255,0.08)';
            }
          }}
        >
          {submitting ? '[ TRANSACTION LOGGED ]' : '[ EXECUTE TRANSACTION ]'}
        </button>
      </div>
    </div>
  );
}
