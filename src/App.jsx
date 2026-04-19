import { useState, useEffect } from 'react';
import { store, uid, todayStr, KEYFRAMES } from './constants.js';
import LoginScreen from './components/screens/LoginScreen.jsx';
import OnboardingScreen from './components/screens/OnboardingScreen.jsx';
import TrackerApp from './components/TrackerApp.jsx';

export default function PaisaTracker() {
  const [ready, setReady] = useState(false);
  const [screen, setScreen] = useState('login');
  const [username, setUsername] = useState('');
  const [salary, setSalary] = useState(0);
  const [expenses, setExpenses] = useState([]);
  const [impulse, setImpulse] = useState([]);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap';
    document.head.appendChild(link);

    const style = document.createElement('style');
    style.textContent = KEYFRAMES;
    document.head.appendChild(style);

    (async () => {
      const u = await store.get('paisa_user');
      const s = await store.get('paisa_salary');
      const e = await store.get('paisa_expenses');
      const im = await store.get('paisa_impulse');
      if (u) setUsername(u);
      if (s) setSalary(Number(s));
      if (e) try { setExpenses(JSON.parse(e)); } catch {}
      if (im) try { setImpulse(JSON.parse(im)); } catch {}
      if (u && s) setScreen('app');
      else if (u) setScreen('onboarding');
      setReady(true);
    })();
  }, []);

  const handleLogin = async (name) => {
    setUsername(name);
    await store.set('paisa_user', name);
    const s = await store.get('paisa_salary');
    if (s) { setSalary(Number(s)); setScreen('app'); }
    else setScreen('onboarding');
  };

  const handleSalary = async (amount) => {
    setSalary(amount);
    await store.set('paisa_salary', String(amount));
    setScreen('app');
  };

  const addExpense = async (exp) => {
    const updated = [{ ...exp, id: uid() }, ...expenses];
    setExpenses(updated);
    await store.set('paisa_expenses', updated);
  };

  const deleteExpense = async (id) => {
    const updated = expenses.filter((e) => e.id !== id);
    setExpenses(updated);
    await store.set('paisa_expenses', updated);
  };

  const addImpulse = async (item) => {
    const updated = [{ ...item, id: uid(), addedAt: Date.now() }, ...impulse];
    setImpulse(updated);
    await store.set('paisa_impulse', updated);
  };

  const purchaseImpulse = async (id) => {
    const item = impulse.find((i) => i.id === id);
    const updImpulse = impulse.filter((i) => i.id !== id);
    setImpulse(updImpulse);
    await store.set('paisa_impulse', updImpulse);
    if (item && item.amount > 0) {
      const newExp = { id: uid(), date: todayStr(), amount: item.amount, title: item.title, category: 'Shopping' };
      const updExp = [newExp, ...expenses];
      setExpenses(updExp);
      await store.set('paisa_expenses', updExp);
    }
  };

  const skipImpulse = async (id) => {
    const updated = impulse.filter((i) => i.id !== id);
    setImpulse(updated);
    await store.set('paisa_impulse', updated);
  };

  const resetAll = async () => {
    await store.del('paisa_user');
    await store.del('paisa_salary');
    await store.del('paisa_expenses');
    await store.del('paisa_impulse');
    setUsername(''); setSalary(0); setExpenses([]); setImpulse([]);
    setScreen('login');
  };

  if (!ready)
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#050810',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#00f5ff',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.8rem',
          letterSpacing: '3px',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: '2px solid rgba(0,245,255,0.15)',
            borderTopColor: '#00f5ff',
            animation: 'spinOrbit 0.8s linear infinite',
          }}
        />
        INITIALIZING...
      </div>
    );

  if (screen === 'login') return <LoginScreen onLogin={handleLogin} />;
  if (screen === 'onboarding') return <OnboardingScreen username={username} onSalary={handleSalary} />;

  return (
    <TrackerApp
      username={username}
      salary={salary}
      expenses={expenses}
      impulse={impulse}
      onAddExpense={addExpense}
      onDeleteExpense={deleteExpense}
      onAddImpulse={addImpulse}
      onPurchaseImpulse={purchaseImpulse}
      onSkipImpulse={skipImpulse}
      onReset={resetAll}
      onChangeSalary={handleSalary}
    />
  );
}
