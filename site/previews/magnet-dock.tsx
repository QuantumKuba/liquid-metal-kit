import { LiquidButton, LiquidMagnet } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const ACTIONS = [['Home', 'M3 8l6-5 6 5v7H3z'], ['Search', 'M8 13A5 5 0 1 0 8 3a5 5 0 0 0 0 10zM12 12l3.500 3.500'], ['Add', 'M9 4v10M4 9h10'], ['Alerts', 'M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3'], ['You', 'M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z']];

// A row of round buttons: each leans out of line towards the pointer as it passes.
export default function Dock() {
  return (
    <div className="row" style={{ gap: 14 }}>
      {ACTIONS.map(([name, d]) => (
        <LiquidMagnet key={name} reach={60} pull={10}>
          <LiquidButton variant="outline" size="lg" radius={24} aria-label={name} icon={icon(d)} />
        </LiquidMagnet>
      ))}
    </div>
  );
}
