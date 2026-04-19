export default function Toast({ toast }) {
  if (!toast) return null;
  const isSave = toast.type === 'save';
  const isInfo = toast.type === 'info';
  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 9999,
        padding: '12px 18px',
        borderRadius: '8px',
        maxWidth: '320px',
        fontSize: '0.8rem',
        fontWeight: 600,
        lineHeight: 1.4,
        background: isSave ? '#021a10' : isInfo ? '#050c1a' : '#0d0a02',
        border: `1px solid ${isSave ? '#00ff8744' : isInfo ? '#00f5ff33' : '#f59e0b44'}`,
        color: isSave ? '#00ff87' : isInfo ? '#00f5ff' : '#f59e0b',
        boxShadow: `0 8px 40px rgba(0,0,0,0.6), 0 0 20px ${isSave ? '#00ff8722' : isInfo ? '#00f5ff22' : '#f59e0b22'}`,
        animation: 'slideInToast .25s ease',
        fontFamily: "'JetBrains Mono', monospace",
        letterSpacing: '0.3px',
      }}
    >
      {toast.msg}
    </div>
  );
}
