import { useEffect, useState } from 'react';
import { gemSmoke, heatmap, LiquidDigits, molten } from 'liquid-metal-kit';

const smoke = gemSmoke({ preset: 'opal' }), heat = heatmap({ preset: 'infra' }), oil = molten({ preset: 'oil' });

// The same count in the three effects.
export default function Worn() {
  const [n, setN] = useState(27);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= 99 ? 10 : v + 9)), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="row" style={{ gap: 44 }}>
      <LiquidDigits value={n} size={84} material={smoke} />
      <LiquidDigits value={n} size={84} material={heat} />
      <LiquidDigits value={n} size={84} material={oil} />
    </div>
  );
}
