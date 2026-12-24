import { useState } from 'react';
import { LiquidDateReel } from 'liquid-metal-kit';

export default function Reminder() {
  const [when, setWhen] = useState('2027-03-14T09:30');
  return <LiquidDateReel label="Remind me" mode="datetime" value={when} onChange={setWhen} years={[2026, 2032]} />;
}
