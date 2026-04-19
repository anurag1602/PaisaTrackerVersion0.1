import { CARD, BORDER, CATS, CATCOL, EMOJI } from '../../constants.js';

const SEGMENT_H = 8;
const SEGMENT_GAP = 3;
const SEGMENT_COUNT = 16;
const STRAND_W = 40;

export default function DnaStrands({ expenses }) {
  const catTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
    return acc;
  }, {});

  const maxVal = Math.max(1, ...Object.values(catTotals));
  const activeCats = CATS.filter((c) => catTotals[c] > 0);

  if (activeCats.length === 0) {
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
        <p style={{ color: '#1e3a4a', fontSize: '0.82rem', fontFamily: "'JetBrains Mono', monospace" }}>
          // no financial dna detected — start spending to see your strands
        </p>
      </div>
    );
  }

  const barH = SEGMENT_COUNT * (SEGMENT_H + SEGMENT_GAP);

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
          marginBottom: 24,
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: '2px',
          textTransform: 'uppercase',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ color: 'rgba(0,245,255,0.4)' }}>//</span>
        FINANCIAL_DNA
      </h3>

      <div
        style={{
          display: 'flex',
          gap: 16,
          alignItems: 'flex-end',
          overflowX: 'auto',
          paddingBottom: 8,
        }}
      >
        {activeCats.map((cat, catIdx) => {
          const val = catTotals[cat] || 0;
          const litCount = Math.max(1, Math.round((val / maxVal) * SEGMENT_COUNT));
          const color = CATCOL[cat] || '#64748b';

          return (
            <div
              key={cat}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: color,
                  boxShadow: `0 0 8px ${color}, 0 0 16px ${color}66`,
                  animation: `dnaPulse 2.5s ease infinite`,
                  animationDelay: `${catIdx * 0.3}s`,
                  marginBottom: 4,
                }}
              />

              <div
                style={{
                  width: STRAND_W,
                  height: barH,
                  display: 'flex',
                  flexDirection: 'column-reverse',
                  gap: SEGMENT_GAP,
                  position: 'relative',
                }}
              >
                {Array.from({ length: SEGMENT_COUNT }, (_, i) => {
                  const isLit = i < litCount;
                  const twist = i % 2 === 0 ? STRAND_W : Math.round(STRAND_W * 0.75);
                  const opacity = isLit ? 0.15 + (i / SEGMENT_COUNT) * 0.85 : 0.06;
                  const segColor = isLit ? color : 'rgba(0,245,255,0.15)';
                  return (
                    <div
                      key={i}
                      style={{
                        height: SEGMENT_H,
                        width: twist,
                        margin: '0 auto',
                        borderRadius: 3,
                        background: segColor,
                        opacity,
                        boxShadow: isLit ? `0 0 6px ${color}66` : 'none',
                        transformOrigin: 'bottom center',
                        animation: isLit ? `dnaFill 0.6s ease forwards` : 'none',
                        animationDelay: `${catIdx * 0.08 + i * 0.03}s`,
                        transition: 'opacity 0.3s',
                      }}
                    />
                  );
                })}

                <div
                  style={{
                    position: 'absolute',
                    top: `${barH / 2 - 0.5}px`,
                    left: -4,
                    right: -4,
                    height: 1,
                    background: `linear-gradient(90deg, transparent, ${color}33, transparent)`,
                  }}
                />
              </div>

              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: color,
                  boxShadow: `0 0 8px ${color}, 0 0 16px ${color}66`,
                  animation: `dnaPulse 2.5s ease infinite`,
                  animationDelay: `${catIdx * 0.3 + 1.25}s`,
                  marginTop: 4,
                }}
              />

              <div style={{ textAlign: 'center', marginTop: 4 }}>
                <div style={{ fontSize: '1rem' }}>{EMOJI[cat]}</div>
                <div
                  style={{
                    color: color,
                    fontSize: '0.55rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    letterSpacing: '0.5px',
                    marginTop: 2,
                    textTransform: 'uppercase',
                  }}
                >
                  {cat.slice(0, 3)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 12,
          color: '#1e3a4a',
          fontSize: '0.62rem',
          fontFamily: "'JetBrains Mono', monospace",
          borderTop: '1px solid rgba(0,245,255,0.04)',
          paddingTop: 10,
        }}
      >
        // strand height = proportional spend · helix segments represent spending intensity
      </div>
    </div>
  );
}
