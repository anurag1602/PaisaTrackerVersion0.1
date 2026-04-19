import HudNumber from '../ui/HudNumber.jsx';
import { CARD, BORDER } from '../../constants.js';

export default function MetricCard({ label, value, formatter, color, subtitle, onClick, scanDelay = '0s' }) {
  const bracketStyle = {
    position: 'absolute',
    width: 12,
    height: 12,
    borderColor: `${color}55`,
    borderStyle: 'solid',
    borderWidth: 0,
    transition: 'all 0.3s',
  };

  return (
    <div
      onClick={onClick}
      style={{
        background: CARD,
        border: `1px solid ${BORDER}`,
        borderRadius: 12,
        padding: '16px 18px',
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: `0 4px 20px ${color}0a`,
      }}
      className="scan-card"
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${color}33`;
        e.currentTarget.style.boxShadow = `0 4px 24px ${color}20`;
        const brackets = e.currentTarget.querySelectorAll('.bracket');
        brackets.forEach((b) => {
          b.style.borderColor = `${color}88`;
        });
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = BORDER;
        e.currentTarget.style.boxShadow = `0 4px 20px ${color}0a`;
        const brackets = e.currentTarget.querySelectorAll('.bracket');
        brackets.forEach((b) => {
          b.style.borderColor = `${color}33`;
        });
      }}
    >
      <div
        className="bracket"
        style={{
          ...bracketStyle,
          top: 6,
          left: 6,
          borderTopWidth: 1.5,
          borderLeftWidth: 1.5,
          borderColor: `${color}33`,
        }}
      />
      <div
        className="bracket"
        style={{
          ...bracketStyle,
          bottom: 6,
          right: 6,
          borderBottomWidth: 1.5,
          borderRightWidth: 1.5,
          borderColor: `${color}33`,
        }}
      />

      <div
        style={{
          color: '#334155',
          fontSize: '0.58rem',
          fontWeight: 700,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginBottom: 8,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {label}
      </div>
      <div
        style={{
          color,
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 700,
          fontSize: '1.15rem',
          letterSpacing: '-0.5px',
          lineHeight: 1,
        }}
      >
        <HudNumber value={value} formatter={formatter} />
      </div>
      {subtitle && (
        <div
          style={{
            color: '#1e3a4a',
            fontSize: '0.6rem',
            marginTop: 6,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
}
