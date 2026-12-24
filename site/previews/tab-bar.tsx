import { useState } from 'react';
import { LiquidTabBar } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d={d} /></svg>;
const SECTIONS = [
  { value: 'home', label: 'Home', icon: icon('M3 8l6-5 6 5v7H3z') },
  { value: 'library', label: 'Library', icon: icon('M3 3h4v12H3zM11 3h4v12h-4z') },
  { value: 'alerts', label: 'Alerts', icon: icon('M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3') },
  { value: 'you', label: 'You', icon: icon('M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z') },
];

export default function Sections() {
  const [section, setSection] = useState('home');
  return <LiquidTabBar label="Main" items={SECTIONS} value={section} onChange={setSection} style={{ width: 'min(340px, 100%)' }} />;
}
