import { useState } from 'react';
import { LiquidInput } from 'liquid-metal-kit';

export default function Username() {
  const [name, setName] = useState('quicksilver');
  return <LiquidInput label="Username" start="@" value={name} onChange={setName} style={{ width: 300 }} />;
}
