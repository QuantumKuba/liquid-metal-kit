import { useEffect, useState } from 'react';
import { LiquidDigits } from 'liquid-metal-kit';

// A clock: two numbers with drops between them. Only the channels that differ move each second.
export default function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const two = { minimumIntegerDigits: 2 };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }} role="timer" aria-label="The time">
      <LiquidDigits value={now.getHours()} format={two} size={72} />
      <b style={{ fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now.getMinutes()} format={two} size={72} />
      <b style={{ fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now.getSeconds()} format={two} size={72} material="gold" />
    </div>
  );
}
