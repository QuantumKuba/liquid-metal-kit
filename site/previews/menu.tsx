import { useState } from 'react';
import { LiquidMenu } from 'liquid-metal-kit';

export default function Options() {
  const [autosave, setAutosave] = useState(true);
  const [sort, setSort] = useState('newest');
  return (
    <LiquidMenu trigger="Options" label="Options" items={[
      { label: 'Copy link', hint: '⌘C' },
      { label: 'Share', items: [{ label: 'As a page' }, { label: 'As a file' }] },
      'separator',
      { label: 'Autosave', checked: autosave, onSelect: () => setAutosave(!autosave) },
      { heading: 'Sort by' },
      { label: 'Newest', radio: true, checked: sort === 'newest', onSelect: () => setSort('newest') },
      { label: 'Name', radio: true, checked: sort === 'name', onSelect: () => setSort('name') },
      'separator',
      { label: 'Delete', danger: true },
    ]} />
  );
}
