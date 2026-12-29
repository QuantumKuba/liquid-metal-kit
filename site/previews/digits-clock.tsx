import { useEffect, useState } from 'react';
import { LiquidDigits } from 'liquid-metal-kit';

// A clock: three numbers side by side. Each second a front runs down through the seconds.
export default function Clock() {
  // No time until it is on the page: the page is built ahead, at another second.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const two = { minimumIntegerDigits: 2 };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }} role="timer" aria-label="The time">
      <LiquidDigits value={now?.getHours() ?? 0} format={two} size={72} />
      <b style={{ flex: 'none', fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getMinutes() ?? 0} format={two} size={72} />
      <b style={{ flex: 'none', fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getSeconds() ?? 0} format={two} size={72} material="gold" />
    </div>
  );
}
