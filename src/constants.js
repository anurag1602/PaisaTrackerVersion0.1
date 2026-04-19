export const CATS = [
  'Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Health', 'Groceries', 'Other',
];

export const ESSENTIAL = new Set(['Bills', 'Health', 'Groceries']);

export const EMOJI = {
  Food: '🍛', Travel: '🚗', Bills: '📋', Shopping: '🛍️',
  Entertainment: '🎬', Health: '💊', Groceries: '🛒', Other: '📦',
};

export const CATCOL = {
  Food: '#ff6b35',
  Travel: '#00f5ff',
  Bills: '#64748b',
  Shopping: '#ff4d8f',
  Entertainment: '#00e5ff',
  Health: '#00ff87',
  Groceries: '#22c55e',
  Other: '#64748b',
};

export const BG = '#050810';
export const CARD = '#0c0e1a';
export const CARD2 = '#0a0c16';
export const BORDER = 'rgba(0,245,255,0.08)';
export const CYAN = '#00f5ff';
export const AMBER = '#f59e0b';
export const NEON_GREEN = '#00ff87';
export const DANGER = '#ff2d55';

export const inp = {
  width: '100%',
  background: 'transparent',
  border: 'none',
  borderBottom: `1px solid rgba(0,245,255,0.2)`,
  color: '#e2e8f0',
  borderRadius: 0,
  padding: '8px 4px',
  fontSize: '0.875rem',
  outline: 'none',
  fontFamily: "'JetBrains Mono', monospace",
  boxSizing: 'border-box',
  transition: 'border-color 0.2s, box-shadow 0.2s',
};

export const fmt = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(n || 0);

export const todayStr = () => new Date().toISOString().split('T')[0];
export const uid = () => `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export const getSassy = (pct) => {
  if (pct <= 0)
    return { msg: 'Budget has LEFT THE CHAT. Your wallet needs CPR and a priest.', e: '☠️', c: DANGER };
  if (pct < 10)
    return { msg: 'MAYDAY MAYDAY. Step away from Swiggy. I repeat, step AWAY from Swiggy.', e: '🚨', c: DANGER };
  if (pct < 20)
    return { msg: 'Dangerously close to broke. Rice at home. Atta at home. Dignity? Also at home.', e: '😬', c: '#f97316' };
  if (pct < 35)
    return { msg: "Your wallet is SWEATING. Tell your friends you're on a 'spiritual fast' this weekend.", e: '😅', c: AMBER };
  if (pct < 50)
    return { msg: 'Halfway through the money. How far into the month are we? That math better be mathing.', e: '🤔', c: AMBER };
  if (pct < 65)
    return { msg: "Schrödinger's Budget — simultaneously fine and not fine. We observe and we worry.", e: '😐', c: '#84cc16' };
  if (pct < 80)
    return { msg: 'Surprisingly responsible! Your CA would almost be proud of you. Almost.', e: '😌', c: NEON_GREEN };
  return { msg: "Financial LEGEND status activated. SIPs? Index funds? Are you Zerodha's golden child?", e: '🤑', c: NEON_GREEN };
};

export const calcStreak = (expenses) => {
  const nonEssentialDays = new Set(
    expenses.filter((e) => !ESSENTIAL.has(e.category)).map((e) => e.date)
  );
  let n = 0, d = new Date();
  while (n < 366) {
    if (nonEssentialDays.has(d.toISOString().split('T')[0])) break;
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
};

export const fmtTimer = (ms) => {
  if (ms <= 0) return null;
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const store = {
  get: async (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: async (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch {} },
  del: async (k) => { try { localStorage.removeItem(k); } catch {} },
};

export const KEYFRAMES = `
  * { box-sizing:border-box; margin:0; padding:0; }
  body { font-family:'Space Grotesk',system-ui,sans-serif; background:#050810; overflow-x:hidden; }
  #root { width:100% !important; max-width:100% !important; border:none !important; text-align:left !important; background:#050810; }
  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-track { background:#050810; }
  ::-webkit-scrollbar-thumb { background:#00f5ff22; border-radius:2px; }
  ::-webkit-scrollbar-thumb:hover { background:#00f5ff44; }

  @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  @keyframes slideInToast { from{opacity:0;transform:translateX(12px)} to{opacity:1;transform:translateX(0)} }

  @keyframes gridDrift {
    0%   { transform: translateX(0) translateY(0); }
    100% { transform: translateX(40px) translateY(40px); }
  }
  @keyframes scanlinePass {
    0%   { transform: translateY(-100%); opacity: 0.05; }
    100% { transform: translateY(100vh); opacity: 0.05; }
  }

  @keyframes glitchShift {
    0%,90%,100% { clip-path:inset(0 0 100% 0); transform:none; opacity:0; }
    91% { clip-path:inset(10% 0 70% 0); transform:translate(-3px,0); opacity:0.8; }
    93% { clip-path:inset(45% 0 20% 0); transform:translate(3px,0); opacity:0.8; }
    96% { clip-path:inset(75% 0 5% 0); transform:translate(-2px,0); opacity:0.7; }
    98% { clip-path:inset(0 0 100% 0); transform:none; opacity:0; }
  }
  @keyframes glitchColor1 {
    0%,88%,100% { opacity:0; }
    89% { opacity:0.7; transform:translate(-4px,0); }
    94% { opacity:0.5; transform:translate(4px,0); }
    99% { opacity:0; }
  }
  @keyframes glitchColor2 {
    0%,91%,100% { opacity:0; }
    92% { opacity:0.5; transform:translate(3px,1px); }
    97% { opacity:0.4; transform:translate(-3px,0); }
    99% { opacity:0; }
  }

  @keyframes cursorBlink {
    0%,100% { opacity:1; }
    50%      { opacity:0; }
  }

  @keyframes numberRoll {
    0%   { transform:translateY(100%); opacity:0; }
    30%  { opacity:1; }
    100% { transform:translateY(0); opacity:1; }
  }

  @keyframes donutDraw {
    from { stroke-dashoffset: var(--dash-total); }
    to   { stroke-dashoffset: var(--dash-offset); }
  }
  @keyframes glowPulse {
    0%,100% { filter:drop-shadow(0 0 4px currentColor); }
    50%      { filter:drop-shadow(0 0 12px currentColor) drop-shadow(0 0 24px currentColor); }
  }

  @keyframes dnaFill {
    from { opacity:0; transform:scaleY(0); }
    to   { opacity:1; transform:scaleY(1); }
  }
  @keyframes dnaPulse {
    0%,100% { transform:scale(1);   box-shadow:0 0 4px currentColor; }
    50%      { transform:scale(1.5); box-shadow:0 0 12px currentColor,0 0 24px currentColor; }
  }

  @keyframes burnFlash {
    0%,100% { opacity:1; }
    50%      { opacity:0.4; }
  }

  @keyframes cardScan {
    0%   { top:-2px; opacity:0; }
    5%   { opacity:1; }
    95%  { opacity:1; }
    100% { top:calc(100% + 2px); opacity:0; }
  }

  @keyframes hudFlicker {
    0%,97%,100% { opacity:1; }
    98%          { opacity:0.6; }
  }
  @keyframes terminalAppear {
    from { opacity:0; transform:translateX(-6px); }
    to   { opacity:1; transform:translateX(0); }
  }
  @keyframes borderGlow {
    0%,100% { border-color:rgba(0,245,255,0.2); box-shadow:none; }
    50%      { border-color:rgba(0,245,255,0.6); box-shadow:0 0 12px rgba(0,245,255,0.2); }
  }
  @keyframes spinOrbit {
    from { transform:rotate(0deg); }
    to   { transform:rotate(360deg); }
  }
  @keyframes pulseRing {
    0%   { transform:scale(0.9); opacity:0.8; }
    100% { transform:scale(1.3); opacity:0; }
  }

  input[type=date]::-webkit-calendar-picker-indicator { filter:invert(.4) hue-rotate(170deg); cursor:pointer; }
  input[type=number] { -moz-appearance:textfield; }
  input[type=number]::-webkit-outer-spin-button,
  input[type=number]::-webkit-inner-spin-button { -webkit-appearance:none; }
  select option { background:#0a0c16; color:#e2e8f0; }

  .scan-card { position:relative; overflow:hidden; }
  .scan-card::after {
    content:'';
    position:absolute;
    left:0; right:0;
    height:2px;
    background:linear-gradient(90deg,transparent,rgba(0,245,255,0.5),transparent);
    animation:cardScan 8s ease-in-out infinite;
    pointer-events:none;
  }
  .hud-flicker { animation:hudFlicker 6s infinite; }
`;
