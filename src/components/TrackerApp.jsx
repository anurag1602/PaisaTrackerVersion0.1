import { useState } from 'react';
import { BG, CARD, BORDER, AMBER, CYAN, NEON_GREEN, DANGER, fmt, calcStreak, getSassy } from '../constants.js';
import CyberpunkBackground from './backgrounds/CyberpunkBackground.jsx';
import Toast from './ui/Toast.jsx';
import GlitchText from './ui/GlitchText.jsx';
import MetricCard from './dashboard/MetricCard.jsx';
import BurnRateCountdown from './dashboard/BurnRateCountdown.jsx';
import NeuralOracle from './oracle/NeuralOracle.jsx';
import TerminalForm from './forms/TerminalForm.jsx';
import ImpulseForm from './forms/ImpulseForm.jsx';
import ExpenseList from './lists/ExpenseList.jsx';
import ImpulseList from './lists/ImpulseList.jsx';
import HoloDonut from './charts/HoloDonut.jsx';
import DnaStrands from './charts/DnaStrands.jsx';

const TABS = [
  { id: 'dashboard', label: 'DASHBOARD' },
  { id: 'vault', label: 'IMPULSE VAULT' },
  { id: 'dna', label: 'FINANCIAL DNA' },
];

export default function TrackerApp({
  username, salary, expenses, impulse,
  onAddExpense, onDeleteExpense, onAddImpulse, onPurchaseImpulse, onSkipImpulse,
  onReset, onChangeSalary,
}) {
  const [tab, setTab] = useState('dashboard');
  const [toast, setToast] = useState(null);
  const [editingSalary, setEditingSalary] = useState(false);
  const [newSalary, setNewSalary] = useState('');

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  const totalSpent = expenses.reduce((s, e) => s + Number(e.amount), 0);
  const remaining = salary - totalSpent;
  const pct = salary > 0 ? Math.max(0, Math.min(100, (remaining / salary) * 100)) : 100;
  const streak = calcStreak(expenses);
  const sassy = salary > 0 ? getSassy(pct) : null;
  const barColor = pct > 50 ? NEON_GREEN : pct > 20 ? AMBER : DANGER;

  const handleAddExpense = async (exp) => {
    await onAddExpense(exp);
    showToast(`LOGGED: ${fmt(exp.amount)} → "${exp.title}"`);
  };
  const handleDeleteExpense = async (id) => {
    await onDeleteExpense(id);
    showToast('TRANSACTION REMOVED', 'info');
  };
  const handleAddImpulse = async (item) => {
    await onAddImpulse(item);
    showToast('LOCKED IN VAULT — 24h COOLDOWN INITIATED');
  };
  const handleSkipImpulse = async (id) => {
    const item = impulse.find((i) => i.id === id);
    await onSkipImpulse(id);
    showToast(`FUNDS SECURED: ${item ? fmt(item.amount) : 'purchase'} RESISTED`, 'save');
  };
  const handlePurchaseImpulse = async (id) => {
    await onPurchaseImpulse(id);
    showToast('CONVERTED TO EXPENSE', 'info');
  };
  const handleSalaryEdit = async () => {
    const n = Number(newSalary);
    if (n > 0) {
      await onChangeSalary(n);
      setEditingSalary(false);
      setNewSalary('');
      showToast(`BUDGET UPDATED → ${fmt(n)}`);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: BG, color: '#e2e8f0', position: 'relative' }}>
      <CyberpunkBackground />
      <Toast toast={toast} />

      <div style={{ maxWidth: 840, margin: '0 auto', padding: '20px 16px 100px', position: 'relative', zIndex: 1 }}>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 20,
            marginBottom: 28,
          }}
        >
          <div>
            <div
              style={{
                color: CYAN,
                fontSize: '0.58rem',
                fontWeight: 700,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                marginBottom: 4,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <GlitchText color={CYAN} color2="#ff2d55">PAISA TRACKER</GlitchText>
            </div>
            <div
              style={{
                color: '#e2e8f0',
                fontWeight: 700,
                fontSize: '1.15rem',
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Hey, {username}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div
              style={{
                background: streak > 0 ? `${NEON_GREEN}10` : 'transparent',
                border: `1px solid ${streak > 0 ? `${NEON_GREEN}33` : BORDER}`,
                borderRadius: 8,
                padding: '6px 12px',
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
                  background: streak > 0 ? NEON_GREEN : '#1e3a4a',
                  boxShadow: streak > 0 ? `0 0 8px ${NEON_GREEN}` : 'none',
                  flexShrink: 0,
                  animation: streak > 0 ? 'dnaPulse 2s ease infinite' : 'none',
                }}
              />
              <div>
                <div
                  style={{
                    color: streak > 0 ? NEON_GREEN : '#1e3a4a',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    fontFamily: "'JetBrains Mono', monospace",
                    lineHeight: 1,
                  }}
                >
                  {streak}d CLEAN
                </div>
                <div style={{ color: '#0f1e2e', fontSize: '0.55rem', fontFamily: "'JetBrains Mono', monospace" }}>
                  NO-SPEND
                </div>
              </div>
            </div>

            <button
              onClick={onReset}
              style={{
                background: 'transparent',
                border: `1px solid rgba(255,45,85,0.15)`,
                color: '#334155',
                borderRadius: 8,
                padding: '6px 12px',
                fontSize: '0.68rem',
                cursor: 'pointer',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '1px',
                textTransform: 'uppercase',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = DANGER;
                e.currentTarget.style.borderColor = `${DANGER}44`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#334155';
                e.currentTarget.style.borderColor = 'rgba(255,45,85,0.15)';
              }}
            >
              RESET
            </button>
          </div>
        </div>

        <NeuralOracle sassy={sassy} salary={salary} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 12 }}>
          <MetricCard
            label="MONTHLY BUDGET"
            value={salary}
            formatter={fmt}
            color="#64748b"
            subtitle="tap to edit"
            onClick={() => setEditingSalary((v) => !v)}
          />
          <MetricCard
            label="TOTAL SPENT"
            value={totalSpent}
            formatter={fmt}
            color="#f97316"
            subtitle={`${expenses.length} tx`}
          />
          <MetricCard
            label="REMAINING"
            value={Math.abs(remaining)}
            formatter={(v) => (remaining < 0 ? `-${fmt(v)}` : fmt(v))}
            color={remaining < 0 ? DANGER : barColor}
            subtitle={remaining < 0 ? 'OVER BUDGET' : `${Math.round(pct)}% left`}
          />
        </div>

        {editingSalary && (
          <div
            style={{
              background: '#080a14',
              border: `1px solid ${AMBER}33`,
              borderRadius: 10,
              padding: '12px 16px',
              marginBottom: 12,
              display: 'flex',
              gap: 10,
              alignItems: 'center',
              animation: 'fadeUp .2s ease',
            }}
          >
            <span style={{ color: AMBER, fontFamily: "'JetBrains Mono', monospace", fontSize: '1rem', flexShrink: 0 }}>
              ₹
            </span>
            <input
              type="number"
              min="0"
              style={{
                flex: 1,
                background: 'transparent',
                border: `1px solid rgba(245,158,11,0.2)`,
                borderRadius: 6,
                padding: '8px 12px',
                color: '#e2e8f0',
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.9rem',
                outline: 'none',
                boxSizing: 'border-box',
              }}
              onFocus={(e) => { e.target.style.borderColor = AMBER; }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(245,158,11,0.2)'; }}
              placeholder={`Current: ${salary}`}
              value={newSalary}
              onChange={(e) => setNewSalary(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSalaryEdit()}
              autoFocus
            />
            <button
              onClick={handleSalaryEdit}
              style={{
                background: 'linear-gradient(135deg,#f59e0b,#d97706)',
                color: '#000',
                border: 'none',
                borderRadius: 6,
                padding: '8px 14px',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '1px',
                textTransform: 'uppercase',
                flexShrink: 0,
              }}
            >
              UPDATE
            </button>
            <button
              onClick={() => setEditingSalary(false)}
              style={{
                background: 'transparent',
                border: '1px solid #334155',
                color: '#64748b',
                borderRadius: 6,
                padding: '8px 12px',
                fontSize: '0.82rem',
                cursor: 'pointer',
                fontFamily: "'JetBrains Mono', monospace",
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>
        )}

        <BurnRateCountdown totalSpent={totalSpent} salary={salary} />

        <div style={{ display: 'flex', gap: 0, marginTop: 20, marginBottom: 18, borderBottom: '1px solid rgba(0,245,255,0.06)' }}>
          {TABS.map((t) => {
            const isActive = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  padding: '10px 18px',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                  border: 'none',
                  borderBottom: `2px solid ${isActive ? CYAN : 'transparent'}`,
                  background: 'transparent',
                  color: isActive ? CYAN : '#334155',
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  position: 'relative',
                  transition: 'color 0.2s, border-color 0.2s',
                  marginBottom: -1,
                }}
              >
                {t.label}
                {t.id === 'vault' && impulse.length > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 6,
                      right: 8,
                      background: DANGER,
                      color: 'white',
                      borderRadius: '50%',
                      width: 16,
                      height: 16,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.55rem',
                      fontWeight: 700,
                    }}
                  >
                    {impulse.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {tab === 'dashboard' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <TerminalForm onAdd={handleAddExpense} />
            <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />
          </div>
        )}

        {tab === 'vault' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <ImpulseForm onAdd={handleAddImpulse} />
            <ImpulseList items={impulse} onPurchase={handlePurchaseImpulse} onSkip={handleSkipImpulse} />
          </div>
        )}

        {tab === 'dna' && (
          <div style={{ display: 'grid', gap: 14 }}>
            <HoloDonut expenses={expenses} salary={salary} />
            <DnaStrands expenses={expenses} />
          </div>
        )}
      </div>
    </div>
  );
}
