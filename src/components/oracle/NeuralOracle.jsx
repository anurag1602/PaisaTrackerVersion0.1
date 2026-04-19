import { useState, useEffect, useRef } from 'react';
import { CARD, CYAN } from '../../constants.js';

const BOOT_MSG = 'NEURAL BUDGET ORACLE v2.4 — ANALYZING...';
const BOOT_SPEED = 22;
const CHAR_SPEED = 28;

export default function NeuralOracle({ sassy, salary }) {
  const [displayed, setDisplayed] = useState('');
  const [phase, setPhase] = useState('idle');
  const timerRef = useRef(null);
  const indexRef = useRef(0);
  const prevMsgRef = useRef('');

  const clearTimer = () => { if (timerRef.current) clearTimeout(timerRef.current); };

  useEffect(() => {
    if (!sassy || !salary) return;
    if (sassy.msg === prevMsgRef.current) return;

    prevMsgRef.current = sassy.msg;
    setPhase('boot');
    setDisplayed('');
    indexRef.current = 0;
    clearTimer();

    const typeBoot = (i) => {
      if (i <= BOOT_MSG.length) {
        setDisplayed(BOOT_MSG.slice(0, i));
        timerRef.current = setTimeout(() => typeBoot(i + 1), BOOT_SPEED);
      } else {
        setTimeout(() => {
          setPhase('message');
          setDisplayed('');
          indexRef.current = 0;
          typeMsg(0, sassy.msg);
        }, 300);
      }
    };

    const typeMsg = (i, msg) => {
      if (i <= msg.length) {
        setDisplayed(msg.slice(0, i));
        timerRef.current = setTimeout(() => typeMsg(i + 1, msg), CHAR_SPEED);
      } else {
        setPhase('done');
      }
    };

    typeBoot(0);
    return clearTimer;
  }, [sassy?.msg, salary]);

  if (!sassy || !salary) return null;

  const isBooting = phase === 'boot';
  const borderColor = isBooting ? `${CYAN}33` : `${sassy.c}33`;
  const labelColor = isBooting ? CYAN : sassy.c;

  return (
    <div
      style={{
        background: CARD,
        border: `1px solid ${borderColor}`,
        borderRadius: 12,
        padding: '14px 18px',
        marginBottom: 16,
        transition: 'border-color 0.6s',
      }}
      className="scan-card"
    >
      <div
        style={{
          color: labelColor,
          fontSize: '0.58rem',
          fontWeight: 700,
          letterSpacing: '2.5px',
          textTransform: 'uppercase',
          marginBottom: 8,
          fontFamily: "'JetBrains Mono', monospace",
          transition: 'color 0.4s',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: labelColor,
            boxShadow: `0 0 6px ${labelColor}`,
            display: 'inline-block',
            flexShrink: 0,
            animation: isBooting ? 'glowPulse 0.8s infinite' : 'none',
          }}
        />
        {isBooting ? 'NEURAL BUDGET ORACLE' : 'ORACLE ASSESSMENT'}
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        {!isBooting && (
          <span style={{ fontSize: '1.2rem', flexShrink: 0, marginTop: 2 }}>
            {sassy.e}
          </span>
        )}
        <p
          style={{
            color: isBooting ? '#334155' : '#94a3b8',
            fontSize: '0.875rem',
            fontStyle: isBooting ? 'normal' : 'italic',
            lineHeight: 1.6,
            fontFamily: isBooting ? "'JetBrains Mono', monospace" : "'Space Grotesk', sans-serif",
            minHeight: '1.4em',
          }}
        >
          {displayed}
          {phase !== 'done' && (
            <span
              style={{
                display: 'inline-block',
                width: '2px',
                height: '1em',
                background: isBooting ? CYAN : sassy.c,
                marginLeft: 2,
                verticalAlign: 'text-bottom',
                animation: 'cursorBlink 0.8s infinite',
              }}
            />
          )}
        </p>
      </div>
    </div>
  );
}
