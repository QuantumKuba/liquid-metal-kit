import { useState } from 'react';
import { LiquidSelect } from 'liquid-metal-kit';

const LANGUAGES = [
  { value: 'en', label: 'English' }, { value: 'pl', label: 'Polish' }, { value: 'de', label: 'German' },
  { value: 'es', label: 'Spanish' }, { value: 'ja', label: 'Japanese' }, { value: 'uk', label: 'Ukrainian' },
];

export default function Language() {
  const [language, setLanguage] = useState<string | null>(null);
  return (
    <LiquidSelect label="Language" placeholder="Choose a language" search="Search languages"
      options={LANGUAGES} value={language} onChange={setLanguage} style={{ width: 280 }} />
  );
}
