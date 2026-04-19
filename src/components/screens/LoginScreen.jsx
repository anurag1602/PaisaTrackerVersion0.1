import { useState } from 'react';
import { BG, CARD, BORDER, AMBER, CYAN } from '../../constants.js';
import GlitchText from '../ui/GlitchText.jsx';
import CyberpunkBackground from '../backgrounds/CyberpunkBackground.jsx';

export default function LoginScreen({ onLogin }) {
  const [name, setName] = useState('');
  const ok = name.trim().length > 0;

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
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 20,
              background: 'linear-gradient(135deg,#f59e0b,#d97706)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              fontSize: '2.2rem',
              fontWeight: 800,
              color: '#000',
              boxShadow: '0 0 40px #f59e0b55, 0 8px 32px #f59e0b33',
              position: 'relative',
            }}
          >
            ₹
            <div
              style={{
                position: 'absolute',
                inset: -6,
                borderRadius: 26,
                border: '1px solid rgba(245,158,11,0.3)',
                animation: 'pulseRing 2.5s ease-out infinite',
              }}
            />
          </div>
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: 800,
              letterSpacing: '-2px',
              lineHeight: 1.1,
              marginBottom: '12px',
              background: 'linear-gradient(135deg, #e2e8f0 30%, #64748b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            <GlitchText color={CYAN} color2="#ff2d55">PAISA TRACKER</GlitchText>
          </h1>
          <p
            style={{
              color: '#334155',
              fontSize: '0.8rem',
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: '0.5px',
            }}
          >
            // because your money deserves better than a notepad file
          </p>
        </div>

        <div
          style={{
            background: CARD,
            border: `1px solid ${BORDER}`,
            borderRadius: 16,
            padding: 32,
            boxShadow: `0 0 60px rgba(0,245,255,0.04), 0 24px 80px rgba(0,0,0,0.4)`,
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
            &gt;_ IDENTIFY OPERATOR
          </label>
          <div style={{ position: 'relative', marginBottom: 16 }}>
            <span
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: CYAN,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.9rem',
                fontWeight: 700,
                pointerEvents: 'none',
              }}
            >
              &gt;
            </span>
            <input
              style={{
                width: '100%',
                background: 'rgba(0,245,255,0.03)',
                border: `1px solid rgba(0,245,255,0.15)`,
                borderRadius: 8,
                padding: '12px 14px 12px 32px',
                color: '#e2e8f0',
                fontSize: '1rem',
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
              placeholder="Your name (e.g. Rahul, Priya...)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && ok && onLogin(name.trim())}
              autoFocus
            />
          </div>
          <button
            onClick={() => ok && onLogin(name.trim())}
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
            [ INITIALIZE SESSION ]
          </button>
        </div>

        <p
          style={{
            textAlign: 'center',
            color: '#1e2a3a',
            fontSize: '0.68rem',
            marginTop: 14,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          // no signup · no server · 100% local
        </p>
      </div>
    </div>
  );
}
