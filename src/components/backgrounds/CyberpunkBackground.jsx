const GRID_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><defs><pattern id='g' width='40' height='40' patternUnits='userSpaceOnUse'><path d='M 40 0 L 0 0 0 40' fill='none' stroke='rgba(0,245,255,0.04)' stroke-width='0.5'/></pattern></defs><rect width='100%' height='100%' fill='url(%23g)'/></svg>`;

export default function CyberpunkBackground() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '-40px',
          backgroundImage: `url("data:image/svg+xml,${GRID_SVG}")`,
          backgroundSize: '40px 40px',
          animation: 'gridDrift 25s linear infinite',
          willChange: 'transform',
          opacity: 0.8,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: '3px',
          background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.05), transparent)',
          animation: 'scanlinePass 10s linear infinite',
          willChange: 'transform',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(5,8,16,0.85) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '5%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,245,255,0.03) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '8%',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.03) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
