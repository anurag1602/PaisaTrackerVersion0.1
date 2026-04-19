import { useState, useEffect, useRef } from 'react';
import { fmt } from '../../constants.js';

export default function HudNumber({ value, formatter = fmt, duration = 500, style = {} }) {
  const [displayed, setDisplayed] = useState(value);
  const prevRef = useRef(value);
  const animRef = useRef(null);

  useEffect(() => {
    if (value === prevRef.current) return;
    const start = prevRef.current;
    const end = value;
    const startTime = performance.now();

    const ease = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const current = start + (end - start) * ease(t);
      setDisplayed(Math.round(current));
      if (t < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayed(end);
        prevRef.current = end;
      }
    };

    if (animRef.current) cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(tick);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [value, duration]);

  return (
    <span
      style={{
        display: 'inline-block',
        overflow: 'hidden',
        verticalAlign: 'bottom',
        ...style,
      }}
    >
      <span
        key={Math.round(value / 1000)}
        style={{ display: 'inline-block', animation: 'numberRoll 0.4s ease' }}
      >
        {formatter(displayed)}
      </span>
    </span>
  );
}
