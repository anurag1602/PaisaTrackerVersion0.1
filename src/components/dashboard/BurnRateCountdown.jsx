import { useState, useEffect } from 'react';
import { CARD, BORDER, CYAN, AMBER, NEON_GREEN, DANGER, fmt } from '../../constants.js';

export default function BurnRateCountdown({ totalSpent, salary }) {
  const [, tick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => tick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const daysElapsed = new Date().getDate();
  const dailyRate = daysElapsed > 0 ? totalSpent / daysElapsed : 0;
  const remaining = salary - totalSpent;
  const daysLeft = dailyRate > 0 ? remaining / dailyRate : Infinity;

  const nowMs = Date.now();
  const depletionMs = nowMs + daysLeft * 86400000;
  const msLeft = depletionMs - nowMs;

  const fmtCountdown = () => {
    if (!isFinite(msLeft) || msLeft <= 0) return null;
    const d = Math.floor(msLeft / 86400000);
    const h = Math.floor((msLeft % 86400000) / 3600000);
    const m = Math.floor((msLeft % 3600000) / 60000);
    const s = Math.floor((msLeft % 60000) / 1000);
    return `${d}d ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };

  const countdownStr = fmtCountdown();
  const isCritical = remaining < salary * 0.1;
  const isDead = remaining <= 0;
  const isClean = dailyRate === 0;

  const usedFraction = salary > 0 ? Math.min(1, totalSpent / salary) : 0;
  const barColor = usedFraction < 0.5 ? NEON_GREEN : usedFraction < 0.8 ? AMBER : DANGER;

  return (
    <div
      style={{
        background: CARD,
        border: `1px solid ${isDead ? `${DANGER}44` : isCritical ? `${DANGER}22` : BORDER}`,
        borderRadius: 12,
        padding: '14px 18px',
        boxShadow: isDead ? `0 0 30px ${DANGER}15` : 'none',
      }}
      className="scan-card"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div>
          <div
            style={{
              color: CYAN,
              fontSize: '0.58rem',
              fontWeight: 700,
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              marginBottom: 4,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            BUDGET BURN RATE
          </div>

          {isDead ? (
            <div
              style={{
                color: DANGER,
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: '1.15rem',
                letterSpacing: '1px',
                animation: 'burnFlash 0.8s infinite',
              }}
            >
              BUDGET INCINERATED
            </div>
          ) : isClean ? (
            <div
              style={{
                color: NEON_GREEN,
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: '0.95rem',
                letterSpacing: '0.5px',
              }}
            >
              NO BURN DETECTED — IMPRESSIVE
            </div>
          ) : (
            <div
              style={{
                color: isCritical ? DANGER : '#e2e8f0',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 700,
                fontSize: '1.3rem',
                letterSpacing: '0.5px',
                animation: isCritical ? 'burnFlash 1.2s infinite' : 'none',
              }}
            >
              {countdownStr || 'DEPLETED'}
            </div>
          )}

          <div
            style={{
              color: '#1e3a4a',
              fontSize: '0.62rem',
              marginTop: 4,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {!isClean && !isDead && `burning ${fmt(dailyRate)}/day`}
            {isClean && '// start spending to see your burn rate'}
            {isDead && '// you have exceeded your budget'}
          </div>
        </div>

        <div
          style={{
            textAlign: 'right',
          }}
        >
          <div
            style={{
              color: '#1e3a4a',
              fontSize: '0.58rem',
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: 2,
            }}
          >
            CONSUMED
          </div>
          <div
            style={{
              color: barColor,
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: '1.1rem',
            }}
          >
            {Math.round(usedFraction * 100)}%
          </div>
        </div>
      </div>

      <div
        style={{
          height: 4,
          background: '#0a0c16',
          borderRadius: 2,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          style={{
            height: '100%',
            borderRadius: 2,
            width: `${usedFraction * 100}%`,
            background: `linear-gradient(90deg, ${NEON_GREEN}, ${AMBER} 60%, ${DANGER})`,
            backgroundSize: '100% 100%',
            backgroundPosition: `${usedFraction * 100}% 0`,
            boxShadow: `0 0 8px ${barColor}66`,
            transition: 'width 0.6s ease',
          }}
        />
      </div>
    </div>
  );
}
