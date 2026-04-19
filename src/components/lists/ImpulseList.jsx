import { useState, useEffect } from 'react';
import { CARD, CARD2, BORDER, AMBER, CYAN, DANGER, NEON_GREEN, fmt, fmtTimer } from '../../constants.js';

export default function ImpulseList({ items, onPurchase, onSkip }) {
  const [, tick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => tick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  if (!items.length)
    return (
      <div
        style={{
          background: CARD,
          border: `1px solid ${BORDER}`,
          borderRadius: 12,
          padding: '40px 20px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: '2rem',
            marginBottom: 10,
            opacity: 0.3,
            filter: 'grayscale(1)',
          }}
        >
          🏦
        </div>
        <p style={{ color: '#1e3a4a', fontSize: '0.82rem', fontFamily: "'JetBrains Mono', monospace" }}>
          // vault is empty — for now. we both know that won't last
        </p>
      </div>
    );

  return (
    <div
      style={{
        background: CARD,
        border: `1px solid ${BORDER}`,
        borderRadius: 12,
        padding: '16px 20px',
      }}
      className="scan-card"
    >
      <h3
        style={{
          color: '#e2e8f0',
          fontWeight: 700,
          fontSize: '0.82rem',
          marginBottom: 16,
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: '2px',
          textTransform: 'uppercase',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ color: 'rgba(245,158,11,0.4)', fontSize: '0.9rem' }}>//</span>
        VAULT_CONTENTS [{items.length}]
      </h3>
      <div style={{ display: 'grid', gap: 12 }}>
        {items.map((item) => {
          const msLeft = item.addedAt + 86400000 - Date.now();
          const locked = msLeft > 0;
          const countdown = fmtTimer(msLeft);
          const pctLeft = locked ? (msLeft / 86400000) * 100 : 0;
          const urgency = pctLeft < 10 ? DANGER : pctLeft < 33 ? '#f97316' : AMBER;

          return (
            <div
              key={item.id}
              style={{
                background: CARD2,
                border: `1px solid ${locked ? 'rgba(245,158,11,0.12)' : `${NEON_GREEN}33`}`,
                borderRadius: 10,
                padding: 14,
                boxShadow: locked ? 'none' : `0 0 24px ${NEON_GREEN}12`,
                transition: 'border-color 0.4s, box-shadow 0.4s',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 10,
                }}
              >
                <div>
                  <div
                    style={{
                      color: '#e2e8f0',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      marginBottom: item.amount > 0 ? 4 : 0,
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {item.title}
                  </div>
                  {item.amount > 0 && (
                    <div
                      style={{
                        color: AMBER,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 700,
                        fontSize: '0.875rem',
                      }}
                    >
                      {fmt(item.amount)}
                    </div>
                  )}
                  <div
                    style={{
                      color: '#1e3a4a',
                      fontSize: '0.65rem',
                      marginTop: 4,
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    LOCKED AT{' '}
                    {new Date(item.addedAt).toLocaleString('en-IN', {
                      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
                    })}
                  </div>
                </div>
                <div
                  style={{
                    padding: '5px 11px',
                    borderRadius: 6,
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    background: locked ? `${urgency}15` : `${NEON_GREEN}15`,
                    border: `1px solid ${locked ? `${urgency}44` : `${NEON_GREEN}44`}`,
                    color: locked ? urgency : NEON_GREEN,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    animation: !locked ? `glowPulse 2s ease infinite` : 'none',
                  }}
                >
                  {locked ? countdown : 'UNLOCKED'}
                </div>
              </div>

              {locked && (
                <div style={{ marginBottom: 12 }}>
                  <div
                    style={{
                      height: 3,
                      background: '#0a0c16',
                      borderRadius: 2,
                      overflow: 'hidden',
                      marginBottom: 4,
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        borderRadius: 2,
                        width: `${pctLeft}%`,
                        background: `linear-gradient(90deg,${urgency},${urgency}88)`,
                        transition: 'width 1s linear',
                        boxShadow: `0 0 8px ${urgency}66`,
                      }}
                    />
                  </div>
                  <div style={{ color: '#1e3a4a', fontSize: '0.62rem', fontFamily: "'JetBrains Mono', monospace" }}>
                    {Math.round(pctLeft)}% cooldown remaining
                  </div>
                </div>
              )}

              {!locked && (
                <div
                  style={{
                    background: `${NEON_GREEN}08`,
                    border: `1px solid ${NEON_GREEN}22`,
                    borderRadius: 6,
                    padding: '8px 12px',
                    marginBottom: 10,
                    color: `${NEON_GREEN}cc`,
                    fontSize: '0.78rem',
                    lineHeight: 1.5,
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  // 24h elapsed. do you <em>still</em> want this?
                </div>
              )}

              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => !locked && onPurchase(item.id)}
                  disabled={locked}
                  style={{
                    flex: 1,
                    padding: '9px 12px',
                    borderRadius: 6,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: locked ? 'not-allowed' : 'pointer',
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    border: locked ? '1px solid rgba(148,163,184,0.06)' : `1px solid ${AMBER}66`,
                    background: locked ? 'transparent' : 'transparent',
                    color: locked ? '#1e3a4a' : AMBER,
                    transition: 'all .2s',
                  }}
                  onMouseEnter={(e) => {
                    if (!locked) {
                      e.currentTarget.style.background = 'rgba(245,158,11,0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  {locked ? '[ LOCKED ]' : '[ PURCHASED ]'}
                </button>
                <button
                  onClick={() => onSkip(item.id)}
                  style={{
                    padding: '9px 14px',
                    borderRadius: 6,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: 'transparent',
                    border: `1px solid ${NEON_GREEN}44`,
                    color: NEON_GREEN,
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    transition: 'all .15s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${NEON_GREEN}12`;
                    e.currentTarget.style.borderColor = NEON_GREEN;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = `${NEON_GREEN}44`;
                  }}
                >
                  [ SKIP ]
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
