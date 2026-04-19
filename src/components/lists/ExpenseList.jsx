import { CARD, BORDER, CATCOL, EMOJI, fmt } from '../../constants.js';

export default function ExpenseList({ expenses, onDelete }) {
  if (!expenses.length)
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
            width: 48,
            height: 48,
            borderRadius: '50%',
            border: '1px solid rgba(0,245,255,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            fontSize: '1.4rem',
          }}
        >
          ∅
        </div>
        <p style={{ color: '#1e3a4a', fontSize: '0.82rem', fontFamily: "'JetBrains Mono', monospace" }}>
          // no transactions logged — either disciplined or forgetful
        </p>
      </div>
    );

  const grouped = expenses.reduce((acc, e) => {
    (acc[e.date] = acc[e.date] || []).push(e);
    return acc;
  }, {});
  const sortedDates = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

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
        <span style={{ color: 'rgba(0,245,255,0.4)', fontSize: '0.9rem' }}>//</span>
        TRANSACTION_LOG
      </h3>
      <div
        style={{
          maxHeight: 480,
          overflowY: 'auto',
          paddingRight: 4,
          display: 'grid',
          gap: 16,
        }}
      >
        {sortedDates.map((date) => {
          const dayTotal = grouped[date].reduce((s, e) => s + Number(e.amount), 0);
          const d = new Date(date + 'T00:00:00');
          const label = d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
          return (
            <div key={date}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 8,
                  paddingBottom: 6,
                  borderBottom: '1px solid rgba(0,245,255,0.06)',
                }}
              >
                <span
                  style={{
                    color: '#334155',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    color: '#f97316',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.75rem',
                    fontWeight: 700,
                  }}
                >
                  {fmt(dayTotal)}
                </span>
              </div>
              {grouped[date].map((e) => (
                <div
                  key={e.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 0',
                    borderBottom: '1px solid rgba(0,245,255,0.03)',
                    animation: 'fadeUp .2s ease',
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      background: (CATCOL[e.category] || '#64748b') + '18',
                      border: `1px solid ${(CATCOL[e.category] || '#64748b')}33`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.9rem',
                      flexShrink: 0,
                    }}
                  >
                    {EMOJI[e.category] || '📦'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        color: '#cbd5e1',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {e.title}
                    </div>
                    <span
                      style={{
                        color: CATCOL[e.category] || '#64748b',
                        fontSize: '0.62rem',
                        fontWeight: 600,
                        padding: '1px 7px',
                        borderRadius: 20,
                        background: (CATCOL[e.category] || '#64748b') + '15',
                        border: `1px solid ${(CATCOL[e.category] || '#64748b')}30`,
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {e.category}
                    </span>
                  </div>
                  <div
                    style={{
                      color: '#f97316',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 700,
                      fontSize: '0.875rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {fmt(e.amount)}
                  </div>
                  <button
                    onClick={() => onDelete(e.id)}
                    style={{
                      background: 'transparent',
                      border: '1px solid rgba(255,45,85,0.2)',
                      color: '#ff2d55',
                      borderRadius: 6,
                      width: 28,
                      height: 28,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.72rem',
                      cursor: 'pointer',
                      flexShrink: 0,
                      transition: 'all .15s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,45,85,0.12)';
                      e.currentTarget.style.borderColor = 'rgba(255,45,85,0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderColor = 'rgba(255,45,85,0.2)';
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
