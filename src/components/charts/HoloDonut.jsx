import { useState } from 'react';
import { CARD, BORDER, CATCOL, EMOJI, fmt } from '../../constants.js';

const R = 70;
const CX = 105;
const CY = 105;
const CIRCUMFERENCE = 2 * Math.PI * R;
const STROKE_W = 18;
const SVG_SIZE = 210;

function shortFmt(n) {
  if (n >= 100000) return `${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}k`;
  return String(Math.round(n));
}

export default function HoloDonut({ expenses, salary }) {
  const [hovered, setHovered] = useState(null);
  const [tooltip, setTooltip] = useState({ x: 0, y: 0 });

  const catTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
    return acc;
  }, {});

  const total = Object.values(catTotals).reduce((s, v) => s + v, 0);
  const entries = Object.entries(catTotals).filter(([, v]) => v > 0);

  const segments = [];
  let cumulative = 0;
  entries.forEach(([cat, val]) => {
    const fraction = total > 0 ? val / total : 0;
    const dash = fraction * CIRCUMFERENCE;
    const offset = CIRCUMFERENCE - cumulative * CIRCUMFERENCE;
    segments.push({ cat, val, fraction, dash, offset, cumulative });
    cumulative += fraction;
  });

  const hoveredData = hovered ? catTotals[hovered] : null;

  return (
    <div
      style={{
        background: CARD,
        border: `1px solid ${BORDER}`,
        borderRadius: 12,
        padding: '20px',
      }}
      className="scan-card"
    >
      <h3
        style={{
          color: '#e2e8f0',
          fontWeight: 700,
          fontSize: '0.82rem',
          marginBottom: 20,
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: '2px',
          textTransform: 'uppercase',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ color: 'rgba(0,245,255,0.4)' }}>//</span>
        SPENDING_MATRIX
      </h3>

      <div
        style={{
          display: 'flex',
          gap: 24,
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <svg
            width={SVG_SIZE}
            height={SVG_SIZE}
            viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
            style={{ overflow: 'visible' }}
          >
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glow-strong">
                <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <circle
              cx={CX} cy={CY} r={R}
              fill="none"
              stroke="rgba(0,245,255,0.04)"
              strokeWidth={STROKE_W}
            />
            <circle
              cx={CX} cy={CY} r={R - STROKE_W - 4}
              fill="none"
              stroke="rgba(0,245,255,0.02)"
              strokeWidth={0.5}
            />
            <circle
              cx={CX} cy={CY} r={R + STROKE_W / 2 + 4}
              fill="none"
              stroke="rgba(0,245,255,0.02)"
              strokeWidth={0.5}
            />

            {entries.length === 0 && (
              <circle
                cx={CX} cy={CY} r={R}
                fill="none"
                stroke="rgba(0,245,255,0.08)"
                strokeWidth={STROKE_W}
                strokeDasharray={`${CIRCUMFERENCE * 0.6} ${CIRCUMFERENCE * 0.4}`}
                strokeLinecap="round"
                transform={`rotate(-90 ${CX} ${CY})`}
              />
            )}

            {segments.map(({ cat, val: _val, dash, offset, cumulative: cum }, i) => {
              const color = CATCOL[cat] || '#64748b';
              const isHov = hovered === cat;
              return (
                <circle
                  key={cat}
                  cx={CX} cy={CY} r={R}
                  fill="none"
                  stroke={color}
                  strokeWidth={isHov ? STROKE_W + 4 : STROKE_W}
                  strokeDasharray={`${dash} ${CIRCUMFERENCE}`}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${CX} ${CY})`}
                  style={{
                    cursor: 'pointer',
                    transition: 'stroke-width 0.2s',
                    filter: isHov ? 'url(#glow-strong)' : 'url(#glow)',
                    '--dash-total': CIRCUMFERENCE,
                    '--dash-offset': offset,
                    animation: `donutDraw 1.2s ease forwards`,
                    animationDelay: `${i * 0.12}s`,
                  }}
                  onMouseEnter={(e) => {
                    setHovered(cat);
                    const rect = e.currentTarget.closest('svg').getBoundingClientRect();
                    setTooltip({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                  }}
                  onMouseLeave={() => setHovered(null)}
                />
              );
            })}

            <text
              x={CX} y={CY - 8}
              textAnchor="middle"
              fill={hovered ? (CATCOL[hovered] || '#00f5ff') : '#f59e0b'}
              fontSize="16"
              fontWeight="700"
              fontFamily="'JetBrains Mono', monospace"
            >
              ₹{shortFmt(hovered && hoveredData ? hoveredData : total)}
            </text>
            <text
              x={CX} y={CY + 12}
              textAnchor="middle"
              fill="rgba(0,245,255,0.4)"
              fontSize="8"
              fontWeight="600"
              fontFamily="'JetBrains Mono', monospace"
              letterSpacing="1.5"
            >
              {hovered ? hovered.toUpperCase() : 'TOTAL SPENT'}
            </text>
          </svg>

          {hovered && hoveredData && (
            <div
              style={{
                position: 'absolute',
                top: tooltip.y + 10,
                left: tooltip.x + 10,
                background: '#080a14',
                border: `1px solid ${CATCOL[hovered] || '#64748b'}55`,
                borderRadius: 8,
                padding: '8px 12px',
                pointerEvents: 'none',
                zIndex: 10,
                minWidth: 100,
                boxShadow: `0 8px 24px rgba(0,0,0,0.5), 0 0 12px ${CATCOL[hovered] || '#64748b'}22`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                <span style={{ fontSize: '0.9rem' }}>{EMOJI[hovered]}</span>
                <span style={{ color: CATCOL[hovered] || '#64748b', fontWeight: 700, fontSize: '0.78rem', fontFamily: "'JetBrains Mono', monospace" }}>
                  {hovered}
                </span>
              </div>
              <div style={{ color: '#e2e8f0', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", fontSize: '0.9rem' }}>
                {fmt(hoveredData)}
              </div>
              <div style={{ color: '#334155', fontSize: '0.65rem', fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>
                {total > 0 ? Math.round((hoveredData / total) * 100) : 0}% of spend
              </div>
            </div>
          )}
        </div>

        <div style={{ flex: 1, minWidth: 140 }}>
          {entries.length === 0 ? (
            <p style={{ color: '#1e3a4a', fontSize: '0.78rem', fontFamily: "'JetBrains Mono', monospace" }}>
              // no spend data yet
            </p>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              {entries.sort(([,a],[,b]) => b - a).map(([cat, val]) => {
                const pct = total > 0 ? (val / total) * 100 : 0;
                const color = CATCOL[cat] || '#64748b';
                return (
                  <div
                    key={cat}
                    style={{ cursor: 'default' }}
                    onMouseEnter={() => setHovered(cat)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: '0.8rem' }}>{EMOJI[cat]}</span>
                        <span style={{ color: hovered === cat ? color : '#475569', fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace', transition: 'color 0.2s'" }}>
                          {cat}
                        </span>
                      </div>
                      <span style={{ color, fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
                        {Math.round(pct)}%
                      </span>
                    </div>
                    <div style={{ height: 3, background: 'rgba(0,245,255,0.04)', borderRadius: 2, overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${pct}%`,
                          background: color,
                          borderRadius: 2,
                          boxShadow: hovered === cat ? `0 0 8px ${color}` : 'none',
                          transition: 'box-shadow 0.2s',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
