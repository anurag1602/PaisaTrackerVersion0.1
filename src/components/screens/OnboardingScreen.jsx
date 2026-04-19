import { useState } from 'react';
import { BG, CARD, BORDER, AMBER, CYAN, fmt } from '../../constants.js';
import CyberpunkBackground from '../backgrounds/CyberpunkBackground.jsx';

export default function OnboardingScreen({ username, onSalary }) {
  const [amt, setAmt] = useState('');
  const num = Number(amt);
  const ok = num > 0 && !isNaN(num);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: BG,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        position: 'relative',
      }}
    >
      <CyberpunkBackground />
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          animation: 'fadeUp .55s ease both',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              color: CYAN,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: 10,
            }}
          >
            WELCOME ABOARD, {username.toUpperCase()}
          </div>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: 800,
              letterSpacing: '-1px',
              color: '#e2e8f0',
              lineHeight: 1.2,
              marginBottom: 10,
            }}
          >
            SET YOUR MONTHLY BUDGET
          </h2>
          <p style={{ color: '#334155', fontSize: '0.8rem', fontFamily: "'JetBrains Mono', monospace" }}>
            // salary, stipend, allowance — no judgment
          </p>
        </div>

        <div
          style={{
            background: CARD,
            border: `1px solid ${BORDER}`,
            borderRadius: 16,
            padding: 32,
            boxShadow: '0 0 60px rgba(0,245,255,0.04)',
          }}
          className="scan-card"
        >
          <label
            style={{
              display: 'block',
              color: CYAN,
              fontSize: '0.62rem',
              fontWeight: 700,
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              marginBottom: 10,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            &gt;_ BUDGET_ALLOCATION (₹)
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: ok ? 8 : 16 }}>
            <span
              style={{
                color: AMBER,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '1.8rem',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              ₹
            </span>
            <input
              type="number"
              min="0"
              style={{
                flex: 1,
                background: 'rgba(0,245,255,0.03)',
                border: `1px solid rgba(0,245,255,0.15)`,
                borderRadius: 8,
                padding: '12px 14px',
                color: '#e2e8f0',
                fontSize: '1.3rem',
                fontFamily: "'JetBrains Mono', monospace",
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = 'rgba(0,245,255,0.5)';
                e.target.style.boxShadow = '0 0 16px rgba(0,245,255,0.12)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(0,245,255,0.15)';
                e.target.style.boxShadow = 'none';
              }}
              placeholder="50000"
              value={amt}
              onChange={(e) => setAmt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && ok && onSalary(num)}
              autoFocus
            />
          </div>
          {ok && (
            <p
              style={{
                color: AMBER,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.75rem',
                textAlign: 'right',
                marginBottom: 14,
                opacity: 0.8,
              }}
            >
              = {fmt(num)} / month
            </p>
          )}
          <button
            onClick={() => ok && onSalary(num)}
            style={{
              width: '100%',
              border: `1px solid ${ok ? AMBER : 'rgba(148,163,184,0.1)'}`,
              borderRadius: 8,
              padding: '13px',
              fontSize: '0.9rem',
              fontWeight: 700,
              cursor: ok ? 'pointer' : 'not-allowed',
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              transition: 'all .2s',
              background: ok ? 'linear-gradient(135deg,#f59e0b,#d97706)' : 'transparent',
              color: ok ? '#000' : '#334155',
              boxShadow: ok ? '0 0 24px #f59e0b33' : 'none',
            }}
          >
            [ DEPLOY BUDGET ]
          </button>
        </div>
      </div>
    </div>
  );
}
