export default function GlitchText({ children, style = {}, color = '#00f5ff', color2 = '#ff2d55' }) {
  return (
    <span style={{ position: 'relative', display: 'inline-block', ...style }}>
      {children}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          color,
          animation: 'glitchColor1 5s infinite',
          animationDelay: '1.2s',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          color: color2,
          animation: 'glitchColor2 5s infinite',
          animationDelay: '1.5s',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {children}
      </span>
    </span>
  );
}
